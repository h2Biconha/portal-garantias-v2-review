// Legacy Supabase public-bucket integration disabled for security.
// It exposed warranty attachments and a complete database snapshot via public URLs.
const disabled = 'Supabase Storage publico desativado. Configure um bucket privado e URLs de leitura temporarias antes de reativar.';

export async function uploadFileToSupabase() {
  return { success: false, error: disabled };
}

export async function syncDbToSupabase() {
  return { success: false, error: disabled };
}

export async function fetchDbFromSupabase() {
  return null;
}

export async function createPresignedUploadUrl() {
  return { success: false, error: disabled };
}
