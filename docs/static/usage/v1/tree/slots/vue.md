```html
<template>
	<wje-tree ref="tree" id="example" reorder>
		<template>
			<wje-icon name="grip-vertical" slot="start"></wje-icon>

			<wje-dropdown label="Start" placement="bottom-start" offset="5" collapsible id="custom-dropdown-basic" slot="end">
			<wje-button size="large" slot="trigger" stop-propagation="true" caret>Large</wje-button>
			<wje-menu variant="context">
				<wje-menu-item>
					<wje-icon name="plane" slot="start"></wje-icon>
					<wje-label>Menu item</wje-label>
				</wje-menu-item>
			</wje-menu>
		</wje-dropdown>
		</template>
		<wje-tree-item value="deciduous" expanded>
			<wje-icon name="folder" filled></wje-icon>
			Deciduous
			<wje-tree-item value="birch">
				<wje-icon name="folder" filled></wje-icon>
				Birch
			</wje-tree-item>
			<wje-tree-item value="maple" expanded>
				<wje-icon name="folder" filled></wje-icon>
				Maple
				<wje-tree-item value="field-maple">
					<wje-icon name="folder" filled></wje-icon>
					Field maple
				</wje-tree-item>
				<wje-tree-item value="red-maple">
					<wje-icon name="folder" filled></wje-icon>
					Red maple
				</wje-tree-item>
				<wje-tree-item value="sugar-maple">
					<wje-icon name="folder" filled></wje-icon>
					Sugar maple
				</wje-tree-item>
			</wje-tree-item>
			<wje-tree-item value="oak">
				<wje-icon name="folder" filled></wje-icon>
				Oak
			</wje-tree-item>
		</wje-tree-item>
		<wje-tree-item value="coniferous">
			<wje-icon name="folder" filled></wje-icon>
			Coniferous
			<wje-tree-item value="cedar">
				<wje-icon name="folder" filled></wje-icon>
				Cedar
			</wje-tree-item>
			<wje-tree-item value="pine">
				<wje-icon name="folder" filled></wje-icon>
				Pine
			</wje-tree-item>
			<wje-tree-item value="spruce">
				<wje-icon name="folder" filled></wje-icon>
				Spruce
			</wje-tree-item>
		</wje-tree-item>
		<wje-tree-item value="non-trees">
			<wje-icon name="folder" filled></wje-icon>
			Non-trees
			<wje-tree-item value="bamboo">
				<wje-icon name="folder" filled></wje-icon>
				Bamboo
			</wje-tree-item>
			<wje-tree-item value="cactus">
				<wje-icon name="folder" filled></wje-icon>
				Cactus
			</wje-tree-item>
			<wje-tree-item value="fern">
				<wje-icon name="folder" filled></wje-icon>
				Fern
			</wje-tree-item>
		</wje-tree-item>
	</wje-tree>
</template>

<script lang="ts">
  import { Tree, TreeItem, Icon } from '@elements/vue';
  import { defineComponent, onBeforeUnmount, onMounted, ref } from 'vue';

  export default defineComponent({
    components: { Tree, TreeItem, Icon },

    setup() {
      const tree = ref(null);

      const handleMove = (event) => {
        const detail = event.detail;

        console.log('Tree moved:', {
          from: detail.from,
          to: detail.to,
          order: detail.order,
          orderElements: detail.orderElements.map((element) => ({
            value: element.getAttribute('value'),
            text: element.innerText.trim(),
          })),
          itemId: detail.itemId,
          targetId: detail.targetId,
          fromParentId: detail.fromParentId,
          toParentId: detail.toParentId,
          position: detail.position,
          orderIds: detail.orderIds,
        });
      };

      onMounted(() => tree.value?.addEventListener('wje-tree:move', handleMove));
      onBeforeUnmount(() => tree.value?.removeEventListener('wje-tree:move', handleMove));

      return { tree };
    },
  });
</script>
```
