<script setup lang="ts">
import { PopoverArrow, PopoverClose, PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from "reka-ui";
</script>

<template>
  <PopoverRoot>
    <PopoverTrigger
      class="rounded-full w-8.75 h-8.75 inline-flex items-center justify-center text-green-800 bg-white shadow-sm border hover:bg-stone-50 cursor-default focus:shadow-[0_0_0_2px]  focus:shadow-black dark:focus:shadow-green-700 focus:outline-none "
      aria-label="Update dimensions"
    >
      <Icon name="lucide:sliders-horizontal" />
    </PopoverTrigger>
    <PopoverPortal>
      <PopoverContent
        side="bottom"
        :side-offset="5"
        class="rounded-lg p-5 w-65 bg-white text-gray-900 shadow-sm border will-change-[transform,opacity] data-[state=open]:data-[side=top]:animate-slideDownAndFade data-[state=open]:data-[side=right]:animate-slideLeftAndFade data-[state=open]:data-[side=bottom]:animate-slideUpAndFade data-[state=open]:data-[side=left]:animate-slideRightAndFade"
      >
        <div class="flex flex-col gap-2.5">
          <p class="text-gray-900 text-sm leading-4.75 font-semibold mb-2.5">
            Dimensions
          </p>
          <fieldset class="flex gap-5 items-center">
            <label
              class="text-xs text-green-800 w-18.75"
              for="width"
            > Width </label>
            <input
              id="width"
              class="w-full inline-flex bg-stone-50 items-center justify-center flex-1 rounded px-2.5 text-xs leading-none text-green-800 shadow-[0_0_0_1px] shadow-green-600 h-[25px] focus:shadow-[0_0_0_2px] focus:shadow-green-700 outline-none"
              defaultValue="100%"
            >
          </fieldset>
          <fieldset class="flex gap-5 items-center">
            <label
              class="text-xs text-green-800 w-18.75"
              for="maxWidth"
            > Max. width </label>
            <input
              id="maxWidth"
              class="w-full inline-flex bg-stone-50 items-center justify-center flex-1 rounded px-2.5 text-xs leading-none text-green-800 shadow-[0_0_0_1px] shadow-green-600 h-[25px] focus:shadow-[0_0_0_2px] focus:shadow-green-700 outline-none"
              defaultValue="300px"
            >
          </fieldset>
          <fieldset class="flex gap-5 items-center">
            <label for="height">Coucou</label>
            <input
              id="height"
              class="w-full inline-flex bg-stone-50 items-center justify-center flex-1 rounded px-2.5 text-xs leading-none text-green-800 shadow-[0_0_0_1px] shadow-green-600 h-[25px] focus:shadow-[0_0_0_2px] focus:shadow-green-700 outline-none"
              defaultValue="25px"
            >
          </fieldset>
          <fieldset class="flex gap-5 items-center">
            <label
              class="text-xs text-green-800 w-18.75"
              for="maxHeight"
            > Max. height </label>
            <input
              id="maxHeight"
              class="w-full inline-flex bg-stone-50 items-center justify-center flex-1 rounded px-2.5 text-xs leading-none text-green-800 shadow-[0_0_0_1px] shadow-green-600 h-6.25 focus:shadow-[0_0_0_2px] focus:shadow-green-700 outline-none"
              defaultValue="none"
            >
          </fieldset>
        </div>
        <PopoverClose
          class="rounded-full h-6.25 w-6.25 inline-flex items-center justify-center text-green-800 absolute top-2 right-2 hover:bg-green-100 focus:shadow-[0_0_0_2px] focus:shadow-green-600 outline-none cursor-default"
          aria-label="Close"
        >
          <Icon name="lucide:x" />
        </PopoverClose>
        <PopoverArrow class="fill-white stroke-gray-200" />
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
