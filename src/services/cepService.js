// Serviço de consulta de CEP via ViaCEP API
const VIACEP_URL = 'https://viacep.com.br/ws';

export async function fetchCepData(cep) {
  // Remove non-numeric characters
  const cleanCep = cep.replace(/\D/g, '');

  if (cleanCep.length !== 8) {
    throw new Error('CEP deve ter 8 dígitos');
  }

  try {
    const response = await fetch(`${VIACEP_URL}/${cleanCep}/json/`);

    if (!response.ok) {
      throw new Error('Erro ao consultar CEP');
    }

    const data = await response.json();

    if (data.erro) {
      throw new Error('CEP não encontrado');
    }

    return {
      cep: data.cep,
      logradouro: data.logradouro,
      bairro: data.bairro,
      cidade: data.localidade,
      estado: data.uf,
      complemento: data.complemento,
      fullAddress: `${data.bairro}, ${data.localidade} - ${data.uf}`,
    };
  } catch (error) {
    if (error.message === 'CEP não encontrado' || error.message === 'CEP deve ter 8 dígitos') {
      throw error;
    }
    throw new Error('Erro de conexão. Verifique sua internet.');
  }
}

// Format CEP input with mask
export function formatCep(value) {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

// Validate CEP format
export function isValidCepFormat(cep) {
  const cleanCep = cep.replace(/\D/g, '');
  return cleanCep.length === 8;
}
