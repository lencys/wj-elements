import Playground from '@site/src/components/global/Playground';
import CodeBlock from '@theme/CodeBlock';
import javascript from './javascript.md';
import success from './success.json';
import warning from './warning.json';
import error from './error.json';

export const jsonFile = (response) => () => <CodeBlock language="json">{JSON.stringify(response, null, 2)}</CodeBlock>;

<Playground
  size="620px"
  code={{
    javascript: {
      files: {
        'index.html': javascript,
        'success.json': jsonFile(success),
        'warning.json': jsonFile(warning),
        'error.json': jsonFile(error),
      },
    },
  }}
  src="usage/v1/universal-service/notifications/demo.html"
/>
