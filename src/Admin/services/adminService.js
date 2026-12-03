const API_URL = "http://localhost:3000/admins"

export async function adminLogin(email,password){
const response = await fetch(`${API_URL}?email=${encodeURIComponent(email)}`);

if(!response.ok){
    throw new Error("unable to connect")
}
const admins =await response.json();

const admin = admins.find((item)=>
item.password === password &&
item.role === "admin"
)
if(!admin){
    throw new Error ("Invalid credentials")
}

return {
    id: admin.id,
    email: admin.email,
    role: admin.role,
  };
}