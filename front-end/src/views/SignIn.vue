<template>
  <div class="ui raised very padded text container segment" style="max-width: 450px; margin-top: 40px;">
    <h2 class="ui dividing header">
      <i class="sign in alternate icon"></i>
      <div class="content">Sign In</div>
    </h2>

    <form class="ui form" @submit.prevent="login">
      <div class="field">
        <label>Email</label>
        <div class="ui left icon input">
          <input type="email" v-model="email" placeholder="Enter your email" required />
          <i class="envelope icon"></i>
        </div>
      </div>

      <div class="field">
        <label>Password</label>
        <div class="ui left icon input">
          <input type="password" v-model="password" placeholder="Enter your password" required />
          <i class="lock icon"></i>
        </div>
      </div>

      <button class="ui fluid primary button" type="submit">
        <i class="sign in alternate icon"></i> Login
      </button>

      <div class="ui message">
        New here? <router-link to="/signup">Create an account</router-link>
      </div>
    </form>
  </div>
</template>

<script>
import { api } from "../helpers/helpers";

export default {
  data() {
    return {
      email: "",
      password: "",
      message: ""
    };
  },
  methods: {
    async login() {
      const res = await api.signIn({
        email: this.email,
        password: this.password
      });
      this.message = res.msg;

      console.log(res);

      if (res.success) {
        this.$router.push("/words");
      } else {
        alert(res.msg);
      }
    }
  }
};
</script>
