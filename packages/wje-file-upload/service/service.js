import { fetchApi } from '../../utils/url.js';

/**
 * Returns a list of file type categories and their corresponding icon names.
 * @returns {Array<object>} An array of objects representing file type categories.
 * Each object contains the following properties:
 * - `type` {Array&lt;string>} A list of file extensions and MIME subtypes associated with the category.
 * - `name` {string} The name of the icon representing the category.
 * @example
 * const types = fileType();
 * console.log(types);
 * // [
 * //   { type: ["jpg", "jpeg", "png", "gif", "bpm", "tiff", "svg"], name: "photo" },
 * //   { type: ["zip", "rar", "cab", "jar", "tar", "gzip", "uue", "bz2", "scorm", "war"], name: "file-type-zip" },
 * //   ...
 * // ]
 */
function fileType() {
    return [
        {
            type: ['jpg', 'jpeg', 'png', 'gif', 'bpm', 'tiff', 'svg'],
            name: 'photo',
        },
        {
            type: ['zip', 'rar', 'cab', 'jar', 'tar', 'gzip', 'uue', 'bz2', 'scorm', 'war'],
            name: 'file-type-zip',
        },
        {
            type: ['mov', 'mp4', 'avi', 'flv'],
            name: 'video',
        },
        {
            type: ['m4a', 'mp3', 'wav'],
            name: 'audio',
        },
        {
            type: ['html', 'html'],
            name: 'file-type-html',
        },
        {
            type: ['css'],
            name: 'code',
        },
        {
            type: ['txt'],
            name: 'file-type-txt',
        },
        {
            type: [
                'doc',
                'docx',
                'msword',
                'vnd.openxmlformats-officedocument.wordprocessingml.document',
                'vnd.ms-word.document.macroenabled.12',
                'vnd.openxmlformats-officedocument.wordprocessingml.template',
                'vnd.ms-word.template.macroenabled.12',
                'vnd.oasis.opendocument.text',
            ],
            name: 'file-type-doc',
        },
        {
            type: [
                'xls',
                'xlsx',
                'vnd.ms-excel',
                'vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                'vnd.ms-excel.sheet.macroenabled.12',
                'vnd.openxmlformats-officedocument.spreadsheetml.template',
                'vnd.ms-excel.template.macroenabled.12',
                'vnd.ms-excel.addin.macroenabled.12',
                'vnd.ms-excel.sheet.binary.macroenabled.12',
                'vnd.oasis.opendocument.spreadsheet',
            ],
            name: 'file-type-xls',
        },
        {
            type: ['pdf'],
            name: 'file-type-pdf',
        },
        {
            type: [
                'ppt',
                'pptx',
                'odp',
                'vnd.ms-powerpoint',
                'vnd.openxmlformats-officedocument.presentationml.presentation',
                'vnd.ms-powerpoint.presentation.macroenabled.12',
                'vnd.openxmlformats-officedocument.presentationml.slideshow',
                'vnd.ms-powerpoint.slideshow.macroenabled.12',
                'vnd.openxmlformats-officedocument.presentationml.template',
                'vnd.ms-powerpoint.template.macroenabled.12',
                'vnd.oasis.opendocument.presentation',
            ],
            name: 'file-type-ppt',
        },
    ];
}

/**
 * Retrieves the icon name for a given file type.
 * @param {string} type The file extension, MIME subtype or category (e.g., "pdf", "vnd.ms-excel", "folder").
 * @returns {string} The name of the icon associated with the file type.
 * @example
 * getFileTypeIcon('pdf'); // Returns the icon name for PDF files.
 * getFileTypeIcon('folder'); // Returns 'folder'.
 */
export function getFileTypeIcon(type) {
    let searchType;
    if (!type) {
        return searchType;
    }

    if (type.toLowerCase() !== 'folder') {
        fileType().forEach((i) => {
            if (i.type.includes(type.toLowerCase())) {
                searchType = i.name;
            }
        });
    } else {
        searchType = 'folder';
    }

    return searchType;
}

/**
 * Returns a function for uploading files either in chunks or as a whole file, based on the provided options.
 * @param {string} url The URL to which the file will be uploaded.
 * @param {number} [chunkSize] The size of each chunk in bytes when uploading in chunks (default is 1MB).
 * @param {boolean} [wholeFile] Whether to upload the file as a whole. If `true`, the entire file is uploaded at once.
 * @returns {Function} A function that takes a file and a preview element as arguments and uploads the file.
 * @example
 * // Upload a file in chunks
 * const uploadInChunks = upload('/upload', 1024 * 512); // 512KB chunks
 * uploadInChunks(file, previewElement);
 * @example
 * // Upload a whole file
 * const uploadWhole = upload('/upload', undefined, true);
 * uploadWhole(file, previewElement);
 */
export function upload(url, chunkSize = 1024 * 1024, wholeFile = false) {
    if (wholeFile) {
        return (file, preview) => uploadWholeFile(url, file, preview);
    }
    return (file, preview) => uploadFileInChunks(url, file, preview, chunkSize);
}

/**
 * Sends one multipart request and checks the status before reading an upload result.
 * @param {string} url Configured upload endpoint.
 * @param {FormData} body File or chunk and its metadata.
 * @param {boolean} final Whether this response contains the upload result.
 * @returns {Promise<unknown>} JSON result for the final request.
 */
async function postFile(url, body, final) {
    const response = await fetchApi(url, { method: 'POST', body });
    if (!response.ok) throw new Error(`Upload failed (HTTP ${response.status})`);
    if (!final) return null;

    try {
        return await response.json();
    } catch {
        throw new Error('Invalid upload response');
    }
}

/**
 * Sends the original byte slices in order. Progress counts only acknowledged chunks.
 * @param {string} url Upload endpoint.
 * @param {File} file File to send in chunks.
 * @param {HTMLElement} preview Element showing upload progress.
 * @param {number|string} [chunkSize] Positive integer number of bytes per chunk.
 * @returns {Promise<object>} Original file and final JSON result.
 * @throws {Error} Rejects invalid sizes and stops at the first failed request.
 */
export async function uploadFileInChunks(url, file, preview, chunkSize = 1024 * 1024) {
    const bytes = Number(chunkSize);
    if (!Number.isSafeInteger(bytes) || bytes <= 0) throw new RangeError('Invalid chunk size');
    if (!file.size) throw new RangeError('Cannot split an empty file');

    const totalChunks = Math.ceil(file.size / bytes);
    let data;
    for (let index = 0; index < totalChunks; index++) {
        const offset = index * bytes;
        const chunk = file.slice(offset, offset + bytes);

        const formData = new FormData();
        formData.append('file', chunk);
        formData.append('chunkIndex', index);
        formData.append('totalChunks', totalChunks);
        formData.append('fileName', file.name);

        data = await postFile(url, formData, index === totalChunks - 1);
        preview.setAttribute('uploaded', offset + chunk.size);
    }
    return { data, file };
}

/**
 * Uploads a complete file and updates the preview after the server acknowledges it.
 * @param {string} url Upload endpoint.
 * @param {File} file File to send.
 * @param {HTMLElement} preview Element showing upload progress.
 * @returns {Promise<object>} Original file and JSON result.
 * @throws {Error} Rejects failed requests and invalid JSON responses.
 */
export async function uploadWholeFile(url, file, preview) {
    const formData = new FormData();
    formData.append('file', file);

    const data = await postFile(url, formData, true);
    preview.setAttribute('uploaded', file.size);
    return { data, file };
}
