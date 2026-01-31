<script setup></script>

<template>
  <h3>Шапка</h3>
  <ul>
    <li>
      <router-link :to="{name:'Home'}">Главная страница</router-link>
    </li>
    <li>
      <router-link :to="{name: 'Second'}">Вторая страница</router-link>
    </li>
    <li>
      <router-link :to="{name:'New'}">Третья страница</router-link>
    </li>
    <li>
      <router-link :to="{name: 'Product', params: {id: 'iphone'}}">Товар iphone</router-link>
    </li>
    <li>
      <router-link :to="{name: 'Product', params: {id: 'samsung'}}">Товар samsung</router-link>
    </li>
  </ul>
  <router-view></router-view>
  <h3>Футер</h3>
</template>

<style scoped></style>
