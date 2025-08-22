"use server"
export async function createBooking(data: any) {
  try {
    const res = await fetch("http://localhost:3000//api/booking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      throw new Error("Failed to create booking");
    }

    return await res.json();
  } catch (error) {
    console.error("createBooking error:", error);
    throw error;
  }
}
