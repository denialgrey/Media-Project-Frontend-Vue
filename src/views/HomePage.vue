<template>
  <div class="row">
    <div class="col d-flex justify-content-center py-5">
      <p
        class="btn bg-danger text-light mx-3"
        @click="home()"
        v-if="!tokenStatus"
      >
        Home
      </p>
      <p
        class="btn bg-dark text-light mx-3"
        @click="goToLoginPage()"
        v-if="!tokenStatus"
      >
        Login
      </p>
      <p
        class="btn bg-dark text-light mx-3"
        @click="logout()"
        v-if="tokenStatus"
      >
        Logout
      </p>
    </div>
  </div>

  <!-- Whats New Start -->
  <section class="whats-news-area pt-50 pb-20">
    <div class="container">
      <div class="row">
        <div class="col-lg-12">
          <div class="row d-flex justify-content-between">
            <div class="col-lg-3 col-md-2">
              <div class="section-tittle mb-30">
                <h3>Whats New</h3>
              </div>
            </div>
            <div class="col-lg-9 col-md-7">
              <div class="properties__button">
                <!--Nav Button  -->
                <nav>
                  <div class="nav nav-tabs" id="nav-tab" role="tablist">
                    <a
                      class="nav-item nav-link active"
                      id="nav-home-tab"
                      data-toggle="tab"
                      href="details.htmlnav-home"
                      role="tab"
                      aria-controls="nav-home"
                      aria-selected="true"
                      @click="categorySearch('')"
                    >
                      All
                    </a>
                    <a
                      class="nav-item nav-link"
                      id="nav-home-tab"
                      data-toggle="tab"
                      href="details.htmlnav-home"
                      role="tab"
                      aria-controls="nav-home"
                      aria-selected="false"
                      @click="categorySearch(category.title)"
                      v-for="(category, index) in categoriesList"
                      :key="index"
                    >
                      {{ category.title }}
                    </a>
                  </div>
                </nav>
                <!--End Nav Button  -->
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-12 mb-3">
          <form action="" class="d-flex justify-content-end">
            <input
              type="text"
              name="searchData"
              class="form-control col-3"
              v-model="searchKey"
            />
            <i
              class="fa-solid fa-magnifying-glass mt-2 ms-3"
              style="font-size: 25px"
              @click="search"
            ></i>
          </form>
        </div>
        <div class="col-12">
          <!-- Nav Card -->
          <div class="tab-content" id="nav-tabContent">
            <!-- card one -->
            <div
              class="tab-pane fade show active"
              id="nav-home"
              role="tabpanel"
              aria-labelledby="nav-home-tab"
            >
              <div class="whats-news-caption">
                <div class="row" v-if="tokenStatus">
                  <div
                    class="col-12 d-flex justify-content-center align-items-center"
                    style="height: 600px"
                    v-if="postsList.length == 0"
                  >
                    <h4>There is no data!</h4>
                  </div>
                  <div
                    class="col-lg-6 col-md-6"
                    v-for="(post, index) in postsList"
                    :key="index"
                  >
                    <div
                      class="single-what-news mb-100"
                      @click="goToNewsDetails(post.post_id)"
                    >
                      <div class="what-img">
                        <img :src="post.image" alt="" />
                      </div>
                      <div class="what-cap">
                        <span class="color1">{{ post.title }}</span>
                        <h4
                          style="
                            white-space: nowrap;
                            overflow: hidden;
                            text-overflow: ellipsis;
                          "
                        >
                          <a href="details.html">{{ post.description }}</a>
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="row" v-else-if="!tokenStatus">
                  <div
                    class="col-12 text-center bg-danger rounded py-5 h4 text-white"
                  >
                    You need to log in to the website to read the posts!
                  </div>
                </div>
              </div>
            </div>
          </div>
          <!-- End Nav Card -->
        </div>
      </div>
    </div>
  </section>
  <!-- Whats New End -->

  <!--Start pagination -->
  <div class="pagination-area pb-45 text-center">
    <div class="container">
      <div class="row">
        <div class="col-xl-12" v-if="tokenStatus">
          <div class="single-wrap d-flex justify-content-center">
            <nav aria-label="Page navigation example">
              <ul class="pagination justify-content-start">
                <li class="page-item">
                  <a class="page-link" href="details.html"
                    ><span class="flaticon-arrow roted"></span
                  ></a>
                </li>
                <li class="page-item active">
                  <a class="page-link" href="details.html">01</a>
                </li>
                <li class="page-item">
                  <a class="page-link" href="details.html">02</a>
                </li>
                <li class="page-item">
                  <a class="page-link" href="details.html">03</a>
                </li>
                <li class="page-item">
                  <a class="page-link" href="details.html"
                    ><span class="flaticon-arrow right-arrow"></span
                  ></a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- End pagination  -->
</template>

<script src="../js/homePage.js"></script>

<style lang="stylus" scoped></style>
