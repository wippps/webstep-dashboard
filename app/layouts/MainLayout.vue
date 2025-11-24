<template>
  <div class="wrapper">
    <div class="wrapper__content w-full flex gap-[35px] pt-[90px]">
      <div class="sticky top-[80px] h-[calc(100vh-80px)]">
        <widgets-aside class="h-full overflow-y-auto" />
      </div>
      <div class="wrapper__content-content w-full">
        <widgets-header />
        <main class="main mt-0">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>
