import { signIn } from "next-auth/react";

export const loginUser = async (username: string, password: string) => {
    console.log("mail: ", username, password)
    const result = await signIn("credentials", {
        username: username, // DummyJSON uses "username"
        password,
        redirect: false,
    });

    if (result?.error) {
        throw new Error(result.error);
    }

    return result;
};