
import loginKawasaki from "../assets/images/loginKawasaki.png";
import dashboardGudang from "../assets/images/dashboardGudang.png";
import dashboardBengkel from "../assets/images/dashboardBengkel.png";
import dashboardOwner from "../assets/images/dashboardOwner.png";
import inputPembelianGudang from "../assets/images/inputpembelianGudang.png";
import mutasiAntarGudang from "../assets/images/mutasiantarGudang.png";
import penjualanBengkel from "../assets/images/penjualanBengkel.png";
import terimaRequestGudang from "../assets/images/terimarequestGudang.png";

import loginWesthoff from "../assets/images/loginWesthoff.png";
import westhoffDapur from "../assets/images/westhoffDapur.png";
import westhoffToko from "../assets/images/westhoffToko.png";

export const projects = [
  {
    id: "kawasaki-adijaya-motor",
    placeholder: false,
    title: "Kawasaki Adijaya Motor",
    category: "Inventory Management System",

    shortDescription:
      "An integrated inventory management system designed to streamline stock monitoring, warehouse operations, inventory transfers, and sales transactions.",

    fullDescription:
      "A web-based inventory management system developed for Kawasaki Adijaya Motor to support daily business operations. The system integrates inventory tracking, warehouse management, stock opname, inventory transfers, and sales transactions into a centralized platform.",

    problem:
      "Managing inventory across multiple warehouse locations and operational areas can be challenging when relying on manual processes. This project aims to improve stock visibility, reduce recording errors, and simplify inventory management.",

    role:
      "Full-Stack Developer. Responsible for developing the frontend interface, backend APIs, database integration, and core inventory management functionalities. Also involved in designing database structures and implementing operational workflows.",

    thumbnail: loginKawasaki,

    screenshots: [
      dashboardGudang,
      dashboardBengkel,
      dashboardOwner,
      inputPembelianGudang,
      mutasiAntarGudang,
      penjualanBengkel,
      terimaRequestGudang,
    ],

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL"
    ],

    keyFeatures: [
      "Real-time Inventory Monitoring",
      "Multi-Warehouse Management",
      "Inventory Transfers",
      "Stock Opname",
      "Sales Transaction Management",
      "Role-Based Access Control"
    ],

    liveDemoUrl: "",
    githubUrl: "",
    year: "2026",
    status: "Completed",
  },

  {
    id: "westhoff",
    placeholder: false,
    title: "Westhoff",
    category: "Business Management System",

    shortDescription:
      "A business management application developed for a traditional cake shop, integrating inventory management and point-of-sale functionality.",

    fullDescription:
      "A desktop-oriented business management application designed to support the daily operations of Westhoff, a traditional cake shop. The application combines inventory management and point-of-sale functionality to help organize product stocks and simplify sales operations.",

    problem:
      "Managing product inventory and recording daily sales separately can create inefficiencies and make it difficult to maintain accurate business records. Westhoff was developed to centralize these operational activities into one application.",

    role:
      "Full-Stack Developer. Responsible for developing the application, integrating frontend and backend services, designing database interactions, and implementing inventory and point-of-sale functionalities.",

    thumbnail: loginWesthoff,

    screenshots: [
      westhoffDapur,
      westhoffToko,
    ],

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL"
    ],

    keyFeatures: [
      "Inventory Management",
      "Point of Sale (POS)",
      "Product Stock Monitoring",
      "Sales Transaction Recording"
    ],

    liveDemoUrl: "",
    githubUrl: "",
    year: "2026",
    status: "Completed",
  },
];
