// import mongoose, { Mongoose } from "mongoose";

// const productSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: [true, "Please enter product name"],
//       maxLength: [200, "Product name cannot exceed 200 characters"],
//     },
//     price: {
//       type: Number,
//       required: [true, "Please enter product price"],
//       maxLength: [5, "Product price cannot exceed 5 digits"],
//     },
//     description: {
//       type: String,
//       required: [true, "Please enter product description"],
//     },
//     ratings: {
//       type: Number,
//       default: 0,
//     },
//     images: [
//       {
//         public_id: {
//           type: String,
//           required: true,
//         },
//         url: {
//           type: String,
//           required: true,
//         },
//       },
//     ],
//     category: {
//       type: String,
//       required: [true, "Please enter product category"],
//       enum: {
//         values: [
//           "Electronics",
//           "Cameras",
//           "Laptops",
//           "Accessories",
//           "Headphones",
//           "Food",
//           "Books",
//           "Sports",
//           "Outdoor",
//           "Home",
//         ],
//         message: "Please select correct category",
//       },
//     },
//     seller: {
//       type: String,
//       required: [true, "Please enter product seller"],
//     },
//     stock: {
//       type: Number,
//       required: [true, "Please enter product stock"],
//     },
//     numOfReviews: {
//       type: Number,
//       default: 0,
//     },
//     reviews: [
//       {
//         user: {
//           type: mongoose.Schema.Types.ObjectId,
//           ref: "User",
//           required: true,
//         },
//         rating: {
//           type: Number,
//           required: true,
//         },
//         comment: {
//           type: String,
//           required: true,
//         },
//       },
//     ],
//     //user that has created product
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Product", productSchema);

//---------------------------------------------------------------------------------------
// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema(
//   {
//     // ==========================================
//     // BASIC PRODUCT INFORMATION
//     // ==========================================
//     name: {
//       type: String,
//       required: [true, "Please enter product name"],
//       trim: true,
//       maxLength: [200, "Product name cannot exceed 200 characters"],
//     },

//     description: {
//       type: String,
//       required: [true, "Please enter product description"],
//       trim: true,
//     },

//     // Current selling price
//     price: {
//       type: Number,
//       required: [true, "Please enter product price"],
//       min: [0, "Product price cannot be negative"],
//     },

//     // Original price before discount
//     originalPrice: {
//       type: Number,
//       min: [0, "Original price cannot be negative"],
//       default: null,
//     },

//     // ==========================================
//     // PRODUCT IMAGES
//     // ==========================================
//     images: [
//       {
//         public_id: {
//           type: String,
//           required: true,
//         },

//         url: {
//           type: String,
//           required: true,
//         },
//       },
//     ],

//     // ==========================================
//     // CATEGORY & BRAND
//     // ==========================================
//     category: {
//       type: String,
//       required: [true, "Please enter product category"],
//       trim: true,
//     },

//     brand: {
//       type: String,
//       trim: true,
//       default: "",
//     },

//     // ==========================================
//     // SELLER
//     // ==========================================
//     seller: {
//       type: String,
//       trim: true,
//       default: "Ecome Store",
//     },

//     // User who created the product
//     // Optional so seeded/template products can
//     // exist without a specific user.
//     user: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       default: null,
//     },

//     // ==========================================
//     // INVENTORY
//     // ==========================================
//     stock: {
//       type: Number,
//       required: [true, "Please enter product stock"],
//       min: [0, "Stock cannot be negative"],
//       default: 0,
//     },

//     // ==========================================
//     // REVIEWS & RATINGS
//     // ==========================================
//     ratings: {
//       type: Number,
//       default: 0,
//       min: [0, "Rating cannot be less than 0"],
//       max: [5, "Rating cannot exceed 5"],
//     },

//     numOfReviews: {
//       type: Number,
//       default: 0,
//       min: [0, "Number of reviews cannot be negative"],
//     },

//     reviews: [
//       {
//         user: {
//           type: mongoose.Schema.Types.ObjectId,
//           ref: "User",
//           required: true,
//         },

//         rating: {
//           type: Number,
//           required: true,
//           min: 1,
//           max: 5,
//         },

//         comment: {
//           type: String,
//           required: true,
//           trim: true,
//         },
//       },
//     ],

//     // ==========================================
//     // DISCOUNT
//     // ==========================================
//     discount: {
//       type: Number,
//       default: 0,
//       min: [0, "Discount cannot be negative"],
//       max: [100, "Discount cannot exceed 100%"],
//     },

//     // ==========================================
//     // FLASH DEALS
//     // ==========================================
//     isFlashDeal: {
//       type: Boolean,
//       default: false,
//     },

//     // Number of products already claimed/sold
//     // during the flash deal.
//     claimed: {
//       type: Number,
//       default: 0,
//       min: [0, "Claimed quantity cannot be negative"],
//     },

//     // Flash deal ending date/time
//     dealEndsAt: {
//       type: Date,
//       default: null,
//     },

//     // ==========================================
//     // HOME PAGE / PRODUCT SECTIONS
//     // ==========================================
//     isNew: {
//       type: Boolean,
//       default: false,
//     },

//     featured: {
//       type: Boolean,
//       default: false,
//     },

//     // ==========================================
//     // OPTIONAL PRODUCT FLAGS
//     // ==========================================
//     isBestSeller: {
//       type: Boolean,
//       default: false,
//     },

//     isOnSale: {
//       type: Boolean,
//       default: false,
//     },

//     // ==========================================
//     // SLUG
//     // ==========================================
//     slug: {
//       type: String,
//       unique: true,
//       lowercase: true,
//       trim: true,
//     },
//   },
//   {
//     timestamps: true,
//   },
// );

// // ==========================================
// // INDEXES
// // ==========================================

// // Useful for search
// productSchema.index({
//   name: "text",
//   description: "text",
//   brand: "text",
//   category: "text",
// });

// // Useful for category filtering
// productSchema.index({ category: 1 });

// // Useful for brand filtering
// productSchema.index({ brand: 1 });

// // Useful for flash deals
// productSchema.index({ isFlashDeal: 1 });

// // Useful for new products
// productSchema.index({ isNew: 1 });

// // Useful for featured products
// productSchema.index({ featured: 1 });

// export default mongoose.model("Product", productSchema);

//---------------------------------------------------------------------------------------
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    // ==========================================
    // BASIC PRODUCT INFORMATION
    // ==========================================
    name: {
      type: String,
      required: [true, "Please enter product name"],
      trim: true,
      maxLength: [200, "Product name cannot exceed 200 characters"],
    },

    description: {
      type: String,
      required: [true, "Please enter product description"],
      trim: true,
    },

    // Product features / bullet points
    features: {
      type: [String],
      default: [],
    },

    // ==========================================
    // PRICE
    // ==========================================
    // Current selling price
    price: {
      type: Number,
      required: [true, "Please enter product price"],
      min: [0, "Product price cannot be negative"],
    },

    // Original price before discount
    originalPrice: {
      type: Number,
      min: [0, "Original price cannot be negative"],
      default: null,
    },

    // ==========================================
    // PRODUCT IMAGES
    // ==========================================
    images: [
      {
        public_id: {
          type: String,
          required: true,
        },

        url: {
          type: String,
          required: true,
        },
      },
    ],

    // ==========================================
    // CATEGORY & BRAND
    // ==========================================
    category: {
      type: String,
      required: [true, "Please enter product category"],
      trim: true,
    },

    brand: {
      type: String,
      trim: true,
      default: "",
    },

    // Available product colors
    colors: {
      type: [String],
      default: [],
    },

    // ==========================================
    // SELLER
    // ==========================================
    seller: {
      type: String,
      trim: true,
      default: "Ecome Store",
    },

    // User who created the product
    // Optional because seeded/template products
    // don't necessarily belong to a real user.
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // ==========================================
    // INVENTORY
    // ==========================================
    stock: {
      type: Number,
      required: [true, "Please enter product stock"],
      min: [0, "Stock cannot be negative"],
      default: 0,
    },

    // Number of products already claimed/sold
    claimed: {
      type: Number,
      default: 0,
      min: [0, "Claimed quantity cannot be negative"],
    },

    // ==========================================
    // REVIEWS & RATINGS
    // ==========================================
    ratings: {
      type: Number,
      default: 0,
      min: [0, "Rating cannot be less than 0"],
      max: [5, "Rating cannot exceed 5"],
    },

    numOfReviews: {
      type: Number,
      default: 0,
      min: [0, "Number of reviews cannot be negative"],
    },

    reviews: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },

        rating: {
          type: Number,
          required: true,
          min: 1,
          max: 5,
        },

        comment: {
          type: String,
          required: true,
          trim: true,
        },
      },
    ],

    // ==========================================
    // DISCOUNT
    // ==========================================
    discount: {
      type: Number,
      default: 0,
      min: [0, "Discount cannot be negative"],
      max: [100, "Discount cannot exceed 100%"],
    },

    // ==========================================
    // FLASH DEALS
    // ==========================================
    isFlashDeal: {
      type: Boolean,
      default: false,
    },

    // Flash deal ending date/time
    dealEndsAt: {
      type: Date,
      default: null,
    },

    // ==========================================
    // HOME PAGE / PRODUCT SECTIONS
    // ==========================================
    isNew: {
      type: Boolean,
      default: false,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    isBestSeller: {
      type: Boolean,
      default: false,
    },

    isOnSale: {
      type: Boolean,
      default: false,
    },

    // ==========================================
    // SLUG
    // ==========================================
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

// ==========================================
// INDEXES
// ==========================================

// Search
productSchema.index({
  name: "text",
  description: "text",
  brand: "text",
  category: "text",
});

// Category filtering
productSchema.index({ category: 1 });

// Brand filtering
productSchema.index({ brand: 1 });

// Flash deals
productSchema.index({ isFlashDeal: 1 });

// New products
productSchema.index({ isNew: 1 });

// Featured products
productSchema.index({ featured: 1 });

// Best sellers
productSchema.index({ isBestSeller: 1 });

// Products on sale
productSchema.index({ isOnSale: 1 });

export default mongoose.model("Product", productSchema);
