
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
email: faker.internet.email(),
username: faker.lorem.sentence(1),
fullName: faker.lorem.sentence(1),
password: "asdf123",
isActive: faker.lorem.sentence(1),
points: faker.lorem.sentence(1),
role: faker.lorem.sentence(1),
profilePicture: faker.lorem.sentence(1),
googleId: faker.lorem.sentence(1),
resetToken: faker.lorem.sentence(1),
resetTokenExpires: faker.lorem.sentence(1),

        };
        data = [...data, fake];
    }
    return data;
};
