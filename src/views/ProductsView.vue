<template>
    Страница товара {{ productId }}
    <h4>{{ productsStore.products[productId].title }}</h4>
    <p>{{ productsStore.products[productId].price }} тг.</p>
</template>

<script>
import { useProductsStore } from '@/stores/products.js';
export default {
    data() {
        return {
            productId: this.$route.params.id,
            productsStore: useProductsStore()
        }
    },
     watch: {
        '$route.params.id': function (newProductId) {
            this.productId = newProductId
        }
    }
}
</script>

<style>

</style>