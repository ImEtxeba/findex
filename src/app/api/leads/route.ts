import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validations";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = leadSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Error de validación",
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, company, email, clients_count, message } = result.data;

    const supabaseAdmin = getSupabaseAdmin();

    const { error } = await supabaseAdmin.from("leads").insert({
      name,
      company,
      email,
      clients_count,
      message: message || null,
    });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          {
            success: false,
            message:
              "Este email ya está registrado. Te contactaremos pronto.",
          },
          { status: 409 }
        );
      }

      console.error("Supabase error:", error);
      return NextResponse.json(
        {
          success: false,
          message:
            "Error interno del servidor. Inténtalo de nuevo más tarde.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "¡Solicitud recibida! Te contactaremos pronto.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Unexpected error:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Error inesperado. Inténtalo de nuevo más tarde.",
      },
      { status: 500 }
    );
  }
}
