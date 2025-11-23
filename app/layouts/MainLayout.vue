<template>
  <div class="wrapper">
    <div class="wrapper__content w-full flex gap-[35px]">
      <widgets-aside />
      <div class="wrapper__content-content w-full">
        <widgets-header />
        <main class="main">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>
