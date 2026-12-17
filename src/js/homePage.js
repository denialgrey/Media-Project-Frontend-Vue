import axios from "axios";
import { mapGetters } from "vuex";

export default {
  name: "HomePage",
  data() {
    return {
      postsList: {},
      categoriesList: {},
      searchKey: "",
      tokenStatus: false,
    };
  },
  computed: {
    ...mapGetters(["storageToken", "storageUserData"]),
  },
  methods: {
    // get all posts
    getAllPosts() {
      axios.get("http://localhost:8000/api/allPosts").then((response) => {
        let posts = response.data.posts;

        for (let i = 0; i < posts.length; i++) {
          if (posts[i].image === null) {
            posts[i].image = "http://localhost:8000/default/default.png";
          } else {
            posts[i].image =
              "http://localhost:8000/postImages/" + posts[i].image;
          }
          this.postsList = posts;
        }
      });
    },
    // load categories
    loadCategories() {
      axios
        .get("http://localhost:8000/api/allCategories")
        .then((response) => {
          let categories = response.data.categories;

          this.categoriesList = categories;
        })
        .catch((error) => {
          console.log(error);
        });
    },
    // search posts
    search() {
      let search = {
        key: this.searchKey,
      };
      console.log("data searching.......");

      axios
        .post("http://localhost:8000/api/post/search", search)
        .then((response) => {
          let searchPost = response.data.searchData;
          for (let i = 0; i < searchPost.length; i++) {
            if (searchPost[i].image === null) {
              searchPost[i].image = "http://localhost:8000/default/default.png";
            } else {
              searchPost[i].image =
                "http://localhost:8000/postImages/" + searchPost[i].image;
            }
            this.postsList = searchPost;
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },
    // category nav search
    categorySearch(searchKey) {
      let search = {
        key: searchKey,
      };

      axios
        .post("http://localhost:8000/api/category/search", search)
        .then((response) => {
          let result = response.data.result;
          console.log(result);

          for (let i = 0; i < result.length; i++) {
            if (result[i].image === null) {
              result[i].image = "http://localhost:8000/default/default.png";
            } else {
              result[i].image =
                "http://localhost:8000/postImages/" + result[i].image;
            }
          }
          this.postsList = result;
        })
        .catch((error) => {
          console.log(error);
        });
    },
    // go to home
    home() {
      this.$router.push({
        name: "homePage",
      });
    },
    // go to detail
    goToNewsDetails(id) {
      this.$router.push({
        name: "newsDetails",
        params: {
          newsId: id,
        },
      });
    },
    // go to login
    goToLoginPage() {
      this.$router.push({
        name: "login",
      });
    },
    // logout
    logout() {
      this.$store.dispatch("setToken", null);
      this.goToLoginPage();
    },
    checkToken() {
      if (
        this.storageToken != null &&
        this.storageToken != undefined &&
        this.storageToken != ""
      ) {
        this.tokenStatus = true;
      } else {
        this.tokenStatus = false;
      }
    },
  },
  mounted() {
    this.checkToken();
    this.getAllPosts();
    this.loadCategories();
  },
};
