const { createApp } = Vue;

const ModalComponent = {
    
    props: {
        image: {
            type: String,
            default: null
        },
        isOpen: {
            type: Boolean,
            default: false
        }
    },

        template:`
        <div v-if="isOpen" class="modal" v-on:click="handleClose">
            <div class="modal-content" v-on:click.stop>
                <button class="close-btn" v-on:click="handleClose">x</button>
                <img v-bind:src="image" alt="Expanded image">
            </div>
        </div>
        `,

        methods: {

            handleClose() {
                this.$emit('close');
            }
        }


};



const GalleryComponent = {

    props: {
        images: {
            type: Array,
            required: true
        },
        loading: {
            type: Boolean,
            default: false
        },
        limit: {
            type: Number
        }
    },

    template: `
    
    <div class="gallery">
        <div 
            v-for="(image, index) in ( loading ? limit : images)"
            v-bind:key="index"
            class="image-container"
            v-on:click="handleImageClick(image)"
        >
            <img 
                v-if="!loading"
                v-bind:src="image"
                v-bind:alt="'Cat Image' + (index + 1)"
            >

            <div v-else class="loading">Loading...</div>
    
        </div>
    </div> 
    `,

    methods: {

        handleImageClick(image) {
            this.$emit('image-clicked', image);
        }
    }
};



const app = createApp ({


    components: {
        'gallery-component': GalleryComponent,
        'modal-component' : ModalComponent
    },

    data(){

        return {
            images: [],
            loading: true,
            limit: 6, /* You can change number of respawning cat images here!  */
            modalImage: null,
            isModalOpen: false
        }
    },

    methods: {

        async fetchImages() {

            this.loading = true;
            this.images = [];


            // This delay function is additional. It allows to show "Loading" process. 
            // You can remove it.
            await new Promise(resolve => setTimeout(resolve, 2000));


            try{
                this.images = await catService.fetchRandomCats(this.limit);
            } catch (error) {
                console.error("Downloading cats failure detected!", error);
                alert("Program could not download the cat images :(");
            } finally {
                this.loading = false;
            }
        },

        refreshImages() {
            this.fetchImages();
        },
        openModal(image){
            this.modalImage = image;
            this.isModalOpen = true;
        },
        closeModal() {
            this.modalImage = null;
            this.isModalOpen = false;
        }
    },

    mounted(){
        this.fetchImages();
    }
});

app.mount('#app');