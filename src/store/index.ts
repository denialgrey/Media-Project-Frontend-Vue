import { createStore } from "vuex";

export default createStore({
  state: {
    userData: {},
    token: "",
  },
  getters: {
    storageToken: (state) => state.token, // get token
    storageUserData: (state) => state.userData, // get userdata
  },
  mutations: {},
  actions: {
    setToken: ({ state }, value) => (state.token = value), // put token
    setUserData: ({ state }, value) => (state.userData = value), // put userdata
  },
  modules: {},
});
