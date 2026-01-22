"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function GetAllUser(token: string) {
    const response = await fetch("https://resback.sampaarsh.cloud/users", {
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    });
    const result = await response.json();
    if (!response.ok) {
        throw new Error(result.message || "Failed to fetch users");
    }
    return result.users || result.data || result;
}

export async function GetByID(userID:number) {
    const data = await fetch(`https://resback.sampaarsh.cloud/users/${userID}`)
    return data.json()
}

export async function AddUser(formData : FormData) {
    const name = formData.get('Username') as string
    const role = formData.get('Role') as string
    const restautentID = formData.get('RestaurantID') as any as number
    
    const data = {
        name , role , restautentID
    }
    await fetch(`https://resback.sampaarsh.cloud/users`,{
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    })
    revalidatePath('manager/users')
    redirect('manager/users')
}