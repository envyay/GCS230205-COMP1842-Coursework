<template>
    <div class="ui raised very padded text container segment" style="max-width: 450px; margin-top: 40px;">
        <h2 class="ui dividing header">
            <i class="user plus icon"></i>
            <div class="content">Sign Up</div>
        </h2>

        <form class="ui form" @submit.prevent="register">
            <div class="field">
                <label>Email</label>
                <div class="ui left icon input">
                    <input type="email" v-model="email" placeholder="Email address" required />
                    <i class="envelope icon"></i>
                </div>
            </div>

            <div class="field">
                <label>Password</label>
                <div class="ui left icon input">
                    <input type="password" v-model="password" placeholder="Create password" required />
                    <i class="lock icon"></i>
                </div>
            </div>

            <button class="ui fluid teal button" type="submit">
                <i class="user plus icon"></i> Create Account
            </button>

            <button type="button" class="ui fluid button" style="margin-top: 10px;" @click="$router.push('/signin')">
                <i class="sign in alternate icon"></i>
                Already have an account? Sign In
            </button>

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
        async register() {
            const res = await api.signUp({
                email: this.email,
                password: this.password
            });
            this.message = res.msg;

            if (res.success) {
                alert("Account created! Please log in.");
                this.$router.push("/signin");
            } else {
                alert(res.msg);
            }
        }
    }
};
</script>
