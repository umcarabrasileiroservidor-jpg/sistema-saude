import React from 'react';

/**
 * Campo com máscara simples (substitui o pacote react-input-mask, que está abandonado).
 * Na máscara, "9" representa um dígito; os demais caracteres são fixos.
 * Ex.: "999.999.999-99" (CPF) ou "(99)99999-9999" (telefone).
 * Mantém a mesma interface: recebe `children` como função que renderiza o input.
 */
export function aplicarMascara(valor: string, mask: string): string {
  const digitos = (valor || '').replace(/\D/g, '');
  let resultado = '';
  let i = 0;
  for (const char of mask) {
    if (i >= digitos.length) break;
    if (char === '9') {
      resultado += digitos[i++];
    } else {
      resultado += char;
    }
  }
  return resultado;
}

interface MaskedInputProps {
  mask: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  id?: string;
  children: (inputProps: React.InputHTMLAttributes<HTMLInputElement>) => React.ReactElement;
}

export default function MaskedInput({ mask, value, onChange, disabled, id, children }: MaskedInputProps) {
  const maxLength = mask.length;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatado = aplicarMascara(e.target.value, mask);
    e.target.value = formatado;
    onChange(e);
  };

  return children({
    id,
    disabled,
    maxLength,
    inputMode: 'numeric',
    value: aplicarMascara(value || '', mask),
    onChange: handleChange,
  });
}
