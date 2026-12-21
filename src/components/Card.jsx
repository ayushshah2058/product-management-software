import React from "react";

const Card = () => {
  const initialproduct = [
    {
      name: "Fantech KM100 Wired Keyboard and Mouse Combo",
      price: 1399,
      description:
        "Budget wired keyboard and mouse set designed for everyday office and home computing.",
      image:
        "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQvzvlSbyv51YVlQ63ddNgF5LXhpGWH0W7sxzaXMz4VTFlPl9FxxKgS5Oc-LY0IwiThC2SHClSRcCnbvy8",
      stock: 25,
    },
    {
      name: "Fantech WK895 Go Pop Office Wireless Keyboard Mouse Combo",
      price: 2699,
      description:
        "Wireless productivity keyboard and mouse combo built for clean desks and wireless convenience.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIf1zdvgy_Is-TZRVTbDK2d7FI0QjaVS1RjAAYH9MGrMqhoh19YRGLNXU&s=10",
      stock: 18,
    },
    {
      name: "Bajeal RGB Wired Gaming Mouse",
      price: 176,
      description:
        "Compact wired gaming mouse with RGB LED lighting and up to 2400 DPI.",
      image:
        "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTFK-wEbKZYtYJSBLVE_Y5r0ECKnHO9sKBSrZOIT1pEILWHvMmxWgXWe3MdFiUMTLz-etPotzFFhW4rbBA",
      stock: 60,
    },
    {
      name: "Fantech MP903 Agile Desk Mat",
      price: 1999,
      description:
        "Extended desk mat offering a smooth surface for gaming mice and keyboard placement.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDzxQcReOIWEBFMPJcJo9Qj85pSNXPlp1lARFbvOVTn5f4_BQD_bwtBoeR&s=10",
      stock: 14,
    },
    {
      name: "Fantech ATO MP905 Kujira Nami Desk Mat",
      price: 2499,
      description:
        "XL themed desk mat with a non-slip base for mouse and keyboard stability.",
      image:
        "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRzGk-sg5v_srbjkfZ0sUTWeOM7VF-L-G0NQypwIcC6Vb498JOUecX0VXxPXTgkmtqDgG4Lm-t9yAq3Czw",
      stock: 9,
    },
    {
      name: "UNITEK D1137A USB-C Foldable Laptop Stand with Docking Station",
      price: 5350,
      description:
        "Foldable aluminum laptop stand with USB-A 5Gbps, USB-C data, and SD/MicroSD card reader ports.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTOKbDPAdDL9O7HLxsc0HsGhZvXVyifpaWSQ8wA_B8OjFyYK-668BOyLGM&s=10",
      stock: 11,
    },
    {
      name: "Wiwu Lohas S100 Laptop Stand",
      price: 3119,
      description:
        "Adjustable and foldable portable stand for 11-inch to 16-inch laptops.",
      image:
        "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTPatV2E9N7tN-DljgU9PiVfhIQyvgvXqyLKAqGeudBETQ8_HYkZhCKqBjckJkBuNOLcZgP9PzCacBh4eg",
      stock: 16,
    },
    {
      name: "Kunyo Monitor Adjustable 360 Degree Single Arm Mount Stand",
      price: 3821,
      description:
        "Single-arm monitor mount with adjustable height and 360-degree rotation to free up desk space.",
      image:
        "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSAxE_9E_gW_Cb2-2IQz7ekV8CjhAZQ525aXqCB2XOuS_MihAUrmwiEWBFWvCq67NdIJLaNz1m2_zDDdQg",
      stock: 12,
    },
    {
      name: "Mini RGB Speaker for PC & Laptop",
      price: 605,
      description:
        "Compact desktop speaker with RGB lighting for everyday audio, calls, and media.",
      image:
        "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRnd1c-2FLpTkvogQm56LpKYVFDDtvsuWaHGPTm_wlWIEgn9Lu-MVzInAFg94RMG9T_yYVo8eVKg2Ygb6k",
      stock: 35,
    },
    {
      name: "3-in-1 Screen Cleaning Kit",
      price: 135,
      description:
        "Cleaning kit with microfiber cloth and brush for laptop, monitor, and phone screens.",
      image:
        "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRpxXeJIhLRd0ZjcDDgdATV5xhPAKNLyDo9H0WMp4eUp4fIMu4gghGQr50tcR85mX3rs0X9o6_nkoGt8zw",
      stock: 50,
    },
  ];

  console.log(initialproduct)
  

  return (
    <>


      <div className="flex flex-wrap justify-around ">
        {initialproduct.map((data) => (
          <div class="relative m-10 w-full max-w-xs overflow-hidden rounded-lg bg-white shadow-md">
            <a href="#">
              <img
                class="h-60 rounded-t-lg  w-full"
                src={data.image}
                alt="product image"
              />
            </a>
            <span class="absolute top-0 left-0 w-28 translate-y-4 -translate-x-6 -rotate-45 bg-black text-center text-sm text-white">
              Sale
            </span>
            <div class="mt-2 px-5 pb-5">
              <a href="#">
                <h5 class="text-xl font-semibold tracking-tight text-slate-900">
                  {data.name}
                </h5>
              </a>
              <div class="mt-1.5 mb-1.5 flex items-center">
                <span class="mr-2 rounded bg-yellow-200 px-2.5 py-0.5 text-xs font-semibold">
                  5.0
                </span>
                <svg
                  aria-hidden="true"
                  class="h-5 w-5 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                <svg
                  aria-hidden="true"
                  class="h-5 w-5 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                <svg
                  aria-hidden="true"
                  class="h-5 w-5 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                <svg
                  aria-hidden="true"
                  class="h-5 w-5 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                <svg
                  aria-hidden="true"
                  class="h-5 w-5 text-yellow-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
              </div>
              <span class="text-xs/4  text-slate-900 ">{data.description}</span>

              <div class="flex items-center justify-between mt-2">
                <p>
                  <span class="text-3xl font-bold text-slate-900">
                    Rs. {data.price}
                  </span>
                </p>
                <a
                  href="#"
                  class="flex items-center rounded-md bg-slate-900 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-300"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="mr-2 h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  Add to cart
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Card;
