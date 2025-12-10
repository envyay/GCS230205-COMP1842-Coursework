<template>
  <div id="app">
    <div class="ui inverted segment navbar">
      <div class="ui center aligned container">
        <div class="ui large secondary inverted pointing menu compact">

          <router-link to="/words" exact class="item">
            <i class="comment outline icon"></i> Words
          </router-link>

          <router-link to="/words/new" class="item">
            <i class="plus circle icon"></i> New
          </router-link>

          <router-link to="/test" class="item">
            <i class="graduation cap icon"></i> Test
          </router-link>

          <router-link to="/signin" class="item">
            <i class="sign in alternate icon"></i> Sign In
          </router-link>

          <router-link to="/signup" class="item">
            <i class="user plus icon"></i> Sign Up
          </router-link>

        </div>
      </div>
    </div>

    <div class="ui text container">
      <flash-message class="myFlash"></flash-message>
      <div class="ui one column grid">
        <div class="column">
          <router-view />
        </div>
      </div>
    </div>
  </div>
</template>
