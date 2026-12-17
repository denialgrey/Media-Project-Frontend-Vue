import axios from "axios";
import { mapGetters } from "vuex";

export default {
  name: "NewsDetails",
  data() {
    return {
      postDetailId: "",
      post: {},
      viewCount: 0,
    };
  },
  computed: {
    ...mapGetters(["storageToken", "storageUserData"]),
  },
  methods: {
    loadPost(id) {
      let post = {
        postDetailId: id,
      };

      axios
        .post("http://localhost:8000/api/post/detail", post)
        .then((response) => {
          let postDetail = response.data.detail;
          if (postDetail.image === null) {
            postDetail.image = "http://localhost:8000/default/default.png";
          } else {
            postDetail.image =
              "http://localhost:8000/postImages/" + postDetail.image;
          }
          this.post = postDetail;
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
    back() {
      this.$router.push({
        name: "homePage",
      });
    },
    loadViewCounts() {
      let actionLogData = {
        user_id: this.storageUserData.id,
        post_id: this.$route.params.newsId,
      };
      axios
        .post("http://localhost:8000/api/post/actionLog", actionLogData)
        .then((response) => {
          console.log(response.data.post.length);
          this.viewCount = response.data.post.length;
        })
        .catch((error) => {
          console.log(error);
        });
    },
  },
  mounted() {
    this.loadViewCounts();
    this.postDetailId = this.$route.params.newsId;
    this.loadPost(this.postDetailId);
  },
};
