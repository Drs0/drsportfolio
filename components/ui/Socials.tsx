
import { readFile } from "fs/promises";
import path from "path";

export const socials = [
    {
        name: 'LinkedIn',
        link: 'https://www.linkedin.com/in/abderrahman-ait-taleb-7b0912273/',
        icon: 'assets/icons/linkedIn.svg'
    },
    {
        name: 'GitHub',
        link: 'https://github.com/Drs0',
        icon: 'assets/icons/github.svg'
    },
]

export async function getSocialsWithIconContent() {
    return Promise.all(
        socials.map(async (social) => ({
            ...social,
            iconContent: await readFile(
                path.join(process.cwd(), "assets", "icons", path.basename(social.icon)),
                "utf8",
            ),
        })),
    );
}
