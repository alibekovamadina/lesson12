<script>
  import { useProductsStore } from './stores/products.js';
  export default {
    data: function () {
      return {
        productStore: useProductsStore()
      }
    }
  
  }
</script>

<template>
  <h3>Шапка</h3>
  <ul>
    <li>
      <router-link :to="{name:'Home'}">Главная страница</router-link>
    </li>
    <li>
      <router-link :to="{name: 'Second'}">Вторая страница</router-link>
    </li>
    <li v-for="(product, id) in productStore.products">
      <router-link :to="{name: 'Product', params: {id: id}}">{{ product.title}}</router-link>
    </li>
  </ul>
  <router-view></router-view>
  <h3>Футер</h3>
</template>

<style scoped></style>
