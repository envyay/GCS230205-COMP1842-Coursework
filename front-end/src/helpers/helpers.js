import axios from 'axios';
import Vue from 'vue';
import vueFlashMessage from 'vue-flash-message';
import 'vue-flash-message/dist/vue-flash-message.min.css';

Vue.use(vueFlashMessage, {
  messageOptions: {
    timeout: 3000,
    pauseOnInteract: true,
  },
});

const vm = new Vue();

const baseURL = 'http://localhost:3000/words/';

const handleError = fn => (...params) =>
  fn(...params).catch(error => {
    vm.flash(`${error.response.status}: ${error.response.statusText}`, 'error');
  });

export const api = {
  getWord: handleError(async id => {
    const res = await axios.get(baseURL + id);
    return res.data;
  }),
  getWords: handleError(async () => {
    const res = await axios.get(baseURL);
    return res.data;
  }),
  deleteWord: handleError(async id => {
    const res = await axios.delete(baseURL + id);
    return res.data;
  }),
  createWord: handleError(async payload => {
    const res = await axios.post(baseURL, payload);
    return res.data;
  }),
  updateWord: handleError(async payload => {
    const res = await axios.put(baseURL + payload._id, payload);
    return res.data;
  }),
    signUp: async (credentials) => {
        try {
            const response = await axios.post(`${'http://localhost:3000/api/auth'}/signup`, credentials);
            return { success: true, msg: response.data };
        } catch (error) {
            return error.response?.data || { success: false, msg: 'Unknown network error' };
        }
    },

    signIn: async (credentials) => {
        try {
            const response = await axios.post(`${'http://localhost:3000/api/auth'}/signin`, credentials);
            return { success: true, msg: response.data };
        } catch (error) {
            return error.response?.data || { success: false, msg: 'Unknown network error' };
        }
    },
};