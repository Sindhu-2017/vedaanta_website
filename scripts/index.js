const swiper = new Swiper(".facilitySwiper", {
    loop:true,
    spaceBetween:30,
    slidesPerView:1,
    navigation:{
        nextEl:".swiper-button-next",
        prevEl:".swiper-button-prev"
    },
    breakpoints:{
        768:{
            slidesPerView:2
        }
    }
});

const swiper2 = new Swiper(".houseSwiper", {
    loop:true,
    spaceBetween:30,
    slidesPerView:1,
    navigation:{
        nextEl:".swiper-button-next",
        prevEl:".swiper-button-prev"
    },
    breakpoints:{
        768:{
            slidesPerView:3
        }

    }

});
const swiper3=new Swiper(".feedbackSwiper",{
    loop:true,
    spaceBetween:30,
    slidesPerView:1,
    pagination:{
        el:".swiper-pagination",
        clickable:true
    },
    breakpoints:{
        768:{
            slidesPerView:2
        }
    }
});


const scrollBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", function () {
    if(window.scrollY > 400){
        scrollBtn.classList.add("show");
    }
    else{
        scrollBtn.classList.remove("show");
    }
});

scrollBtn.addEventListener("click", function(e){
    e.preventDefault();
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});

$("#enquiryForm").validate({
    rules:{

        fullname:{
            required:true,
        },

        phone:{
            required:true,
            digits:true,
            minlength:10,
            maxlength:10
        },

        email:{
            required:true,
            email:true
        },
        interested:{
            required:true
        },
        agree:{
            required:true
        }
    },

    messages:{

        fullname:{
            required:"Enter a value for this field.",
        },

        phone:{
            required:"Enter a number for this field.",
            digits:"Enter only numbers.",
            minlength:"Phone number must be 10 digits.",
            maxlength:"Phone number must be 10 digits."
        },

        email:{
            required:"Enter a value for this field.",
            email:"Enter a valid email address. (eg: yourname@domain.com)"
        },

        interested:{
            required:"Select a value."
        },

        agree:{
            required:"Select this option."
        }

    },

    errorElement:"small",

    errorPlacement:function(error,element){

        error.addClass("text-danger");

        if(element.attr("type")=="checkbox"){
            error.insertAfter(element.closest(".form-check").find("small"));
        }
        else{
            error.insertAfter(element);
        }

    },

    submitHandler:function(form){
        form.reset();

    }

});