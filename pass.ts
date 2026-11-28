import bcrypt from "bcryptjs";

async function main() {
    const hash = await bcrypt.hash('budujoseph', 10);
    console.log(hash);
}

main();