import { useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { useAppStore, Clinic, ClinicUser } from "@/store/useAppStore";

export function useClinic() {
  const supabase = createClient();
  const {
    user,
    activeClinic,
    clinicUser,
    isLoading,
    setUser,
    setActiveClinic,
    setClinicUser,
    setIsLoading,
  } = useAppStore();

  const fetchClinicContext = useCallback(async () => {
    try {
      setIsLoading(true);
      
      // 1. Obter usuário autenticado
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        setUser(null);
        setActiveClinic(null);
        setClinicUser(null);
        return;
      }
      
      setUser(session.user);

      // 2. Obter perfil do usuário na clínica
      const { data: cUserData, error: cUserErr } = await supabase
        .from("clinic_users")
        .select("*")
        .eq("user_id", session.user.id)
        .eq("is_active", true)
        .maybeSingle();

      if (cUserErr || !cUserData) {
        setClinicUser(null);
        setActiveClinic(null);
        return;
      }

      setClinicUser(cUserData as ClinicUser);

      // 3. Obter dados da clínica correspondente
      const { data: clinicData, error: clinicErr } = await supabase
        .from("clinics")
        .select("*")
        .eq("id", cUserData.clinic_id)
        .maybeSingle();

      if (clinicErr || !clinicData) {
        setActiveClinic(null);
        return;
      }

      setActiveClinic(clinicData as Clinic);
    } catch (e) {
      console.error("Erro ao carregar contexto da clínica:", e);
    } finally {
      setIsLoading(false);
    }
  }, [supabase, setUser, setActiveClinic, setClinicUser, setIsLoading]);

  useEffect(() => {
    if (!user) {
      fetchClinicContext();
    }
  }, [user, fetchClinicContext]);

  return {
    user,
    activeClinic,
    clinicUser,
    isLoading,
    refreshContext: fetchClinicContext,
  };
}
