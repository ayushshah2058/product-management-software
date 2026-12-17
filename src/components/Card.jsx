import React from "react";

const Card = () => {
  const products = [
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

  return (
    <>
    <div className="flex flex-wrap justify-around gap-4 ">

      {products.map((data) => (
          <div class=" block max-w-xs px-6 py-2 border border-default rounded-xl shadow-md/20">
          <a href="#">
            <img class="rounded-xl h-60 mx-auto" src={data.image} alt="" />
          </a>
          <a href="#">
            <h5 class="mt-2 mb-2 text-xl font-semibold tracking-tight text-heading">
              {data.name}
            </h5>
          </a>
          <p class="mb-2 text-body">{data.description}</p>
          <h2 className="mb-1 font-bold text-xl">Rs. {data.price}</h2>
          <h2 className="mb-1 text-md">
            In Stock - <span className="font-bold">{data.stock}</span>
          </h2>
          <a
            href="#"
            class="inline-flex items-center rounded-xl hover:bg-orange-600 text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
          >
            Add to Cart
            <svg
              class="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 12H5m14 0-4 4m4-4-4-4"
                />
            </svg>
          </a>
        </div>
      ))}
      </div>
    </>
  );
};

export default Card;
