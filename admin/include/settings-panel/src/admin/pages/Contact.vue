<template>
    <div class="app-contact">
        Hello Contact page
        <input type="text" placeholder="Enter your name" />
        <input type="submit" value="Send" />
    </div>
</template>
  
<script>
    import { onDeactivated } from 'vue'
    export default {
        name: 'ContactPage',
        setup() {
            onDeactivated(() => {
                console.log('Contact page deactivated')
            })
        },
        data () {
            return {
        
            };
        },

        mounted() {
            console.log('Contact page mounted')
        },

        activated() {
            console.log('Contact page activated')
        },

    };
</script>
  
<style lang="css" scoped>
    
</style>