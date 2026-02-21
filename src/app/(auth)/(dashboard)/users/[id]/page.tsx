import UserCard from '@/components/UserCard';
import React from 'react'

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {

    const { id } = await params;


    const res = await fetch(`https://dummyjson.com/users/${id}`);
    const user = await res.json();
    console.log("user", user)

    return (
        <UserCard user={user} />
    )
}

export default Page