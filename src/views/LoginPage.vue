<template>
  <div class="row">
    <div class="col d-flex justify-content-center py-5">
      <p class="btn bg-danger text-light mx-3" @click="home()">Home</p>
      <p class="btn bg-dark text-light mx-3">Login</p>
    </div>
  </div>
  <div class="row">
    <div
      class="col-6 offset-3 py-2 text-center text-white bg-danger rounded rounded-3"
      v-if="userStatus"
    >
      The Credentials Do Not Match!
    </div>
    <div class="col-6 offset-3 my-4 shadow-sm">
      <form>
        <div class="mb-3">
          <label class="form-label">Email address</label>
          <input type="email" class="form-control" v-model="userData.email" />
        </div>
        <div class="mb-3">
          <label class="form-label">Password</label>
          <input
            type="password"
            class="form-control"
            v-model="userData.password"
          />
        </div>
        <div class="d-flex justify-content-center">
          <button
            type="button"
            class="btn bg-primary mx-2"
            @click="accountLogin()"
          >
            Login
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script src="../js/loginPage.js"></script>
