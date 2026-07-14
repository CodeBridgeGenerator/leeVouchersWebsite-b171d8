
import { faker } from "@faker-js/faker";
export default (user,count,categoryIdIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
title: faker.lorem.sentence(""),
description: faker.lorem.sentence(""),
image: faker.lorem.sentence("8"),
points: faker.lorem.sentence(""),
brand: faker.lorem.sentence(""),
discountAmount: faker.lorem.sentence(""),
code: faker.lorem.sentence(""),
expiresAt: faker.lorem.sentence(""),
storeName: faker.lorem.sentence(""),
tagline: faker.lorem.sentence(""),
brandUrl: faker.lorem.sentence(""),
usageCount: faker.lorem.sentence(""),
quantity: faker.lorem.sentence(""),
status: faker.lorem.sentence(""),
categoryId: categoryIdIds[i % categoryIdIds.length],

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
