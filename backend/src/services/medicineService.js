import prisma from "../config/prisma.js";

export const searchMedicinesService = async (query) => {
  return await prisma.price.findMany({
    where: {
      medicine: {
        OR: [
          {
            name: {
              contains: query,
              mode: "insensitive",
            },
          },
          {
            genericName: {
              contains: query,
              mode: "insensitive",
            },
          },
        ],
      },
    },
    include: {
      medicine: true,
      pharmacy: true,
    },
    orderBy: {
      price: "asc",
    },
  });
};