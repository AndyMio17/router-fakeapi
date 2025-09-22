<script >
import HelloWorld from './components/HelloWorld.vue'
import axios from "axios";
export default {
  name: 'apii',
  data(){
    return{
      info:null,

    }
  },
  methods:{
    InvokeAPI(){
      axios
          .get('http://localhost:3005/posts')
          .then(response => {
              this.info = response.data;
      console.log(this.info);

    })
    }
  }
}
</script>

<template>
  <pv-Button @click="InvokeAPI">invoka p</pv-Button>

  <div v-for="infos in info">
    {{infos.title}}
  </div>

  <div>
    <pv-Button @click="$router.go(-1)">Ir hacia atras</pv-Button>
  </div>

  <div>
    <router-link to="/peru/484884?">Peru</router-link>
    <router-link to="/argentina">Argentina</router-link>
    <router-link to="/ecuador">Ecuador</router-link>
    <router-link to="/notfound">NotFound</router-link>
  </div>
    <router-view/>
  <div>

  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
