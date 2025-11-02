
    const products = [
      { name: "Samsung Galaxy A15", oldPrice: "₦150,000", price: "₦125,000",
         image: "images/samung.JPEG", discount: "-25%"
      },
      { name: "Tecno Camon 30", oldPrice: "₦200,000", price: "₦178,000", 
        image: "images/camon30.JPEG", discount: "-15%" 
      },
      { name: "Hisense 32-Inch Smart TV", oldPrice: "₦170,000", price: "₦139,999", 
        image: "images/hisense.JPEG", discount: "-20%" 
      },
      { name: "Binatone Blender", oldPrice: "₦20,000", price: "₦18,500", 
        image: "images/blender.JPEG", discount: "-10%" 
      },
      { name: "Oraimo Power Bank 20000mAh", oldPrice: "₦15,500", price: "₦14,500",
         image: "images/oraimo.JPEG", discount: "-5%" 
        },
      { name: "HP 15 Laptop", oldPrice: "₦450,000", price: "₦395,000",
         image: "images/L15.JPEG", discount: "-18%" 
        },
      { name: "Apple iPhone 14", oldPrice: "₦900,000", price: "₦820,000", 
        image: "images/14.webp", discount: "-12%"
       },
      { name: "Men Nike Sneakers", oldPrice: "₦45,000", price: "₦32,000",
         image: "images/nike.JPEG", discount: "-30%" 
        },
      { name: "Nivea Men Body Lotion", oldPrice: "₦5,200", price: "₦4,800", 
        image: "images/lotion.JPEG", discount: "-8%"
       },
      { name: "Mouka Foam Mattress", oldPrice: "₦115,000", price: "₦89,000", 
        image: "images/bed.JPEG", discount: "-22%" 
      },
      { name: "Sony Wireless Headphones", oldPrice: "₦65,000", price: "₦56,000",
         image: "images/sony.webp", discount: "-14%" 
        },
      { name: "Infinix Zero 30", oldPrice: "₦230,000", price: "₦210,000", 
        image: "images/zero30.JPEG", discount: "-10%" 
      },
      { name: "Oraimo Smart Watch", oldPrice: "₦31,000", price: "₦27,000", 
        image: "images/oraimo.JPEG", discount: "-20%"
       },
      { name: "Scanfrost Gas Cooker", oldPrice: "₦160,000", price: "₦145,000", 
        image: "images/gascooker.JPEG", discount: "-15%"
       },
      { name: "Samsung Earbuds Pro", oldPrice: "₦80,000", price: "₦65,000", 
        image: "images/earbud.JPEG", discount: "-25%" 
      },
      { name: "Adidas Men Slides", oldPrice: "₦20,000", price: "₦18,000", 
        image: "images/adidasslide.JPEG", discount: "-10%"
       },
      { name: "LG 50-Inch Smart TV", oldPrice: "₦380,000", price: "₦295,000", 
        image: "images/lg 50.JPEG", discount: "-22%"
       },
      { name: "iTel P55", oldPrice: "₦112,000", price: "₦102,000", 
        image: "images/p55.JPEG", discount: "-9%" 
      },
      { name: "Dettol Antiseptic 1L", oldPrice: "₦3,500", price: "₦3,200",
         image: "images/dettol.JPEG", discount: "-7%"
      },
      { name: "Natural Hair Dryer", oldPrice: "₦12,000", price: "₦9,500",
         image: "images/dryer.webp", discount: "-18%" 
      }
    ];

    const container = document.getElementById("product-list");

    const product = products.map(function(value, index, array) {
      return `
        <div class="product-card">
          <div class="discount-tag">${value.discount}</div>
          <img src="${value.image}" alt="${value.name}">
          <div class="product-info">
            <h3>${value.name}</h3>
            <div class="old-price">${value.oldPrice}</div>
            <div class="new-price">${value.price}</div>
            <button><i class="fas fa-shopping-cart"></i> Add to Cart</button>
          </div>
        </div>
      `;
    }
  );
    
    container.innerHTML = product.join("");
  


 