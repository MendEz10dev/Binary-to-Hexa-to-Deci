import { useState, useEffect } from 'react';

export function Converter () {

    const [decimal, setDecimal] = useState('');
    const [binary, setBinary] = useState('');
    const [hex, setHex] = useState('');
    const [lastEdited, setLastEdited] = useState(null); // 'decimal', 'binary', 'hex'

    const isDecimalValid = decimal === '' ? null : /^\d+$/.test(decimal);
    const isBinaryValid = binary === '' ? null : /^[01]+$/.test(binary);
    const isHexValid = hex === '' ? null : /^[0-9A-F]+$/i.test(hex);


  useEffect(() => {
    try {
    if (lastEdited === 'decimal') {         // esto asegura que solo reaccionamos si el usuario escribió en el campo decimal.
    if (/^\d+$/.test(decimal)) {            // es una expresión regular que verifica si el valor es un número entero válido.
      const dec = parseInt(decimal, 10);    // convierte el string a número base 10.
      setBinary(dec.toString(2));                   // convierten ese número a binario y hexadecimal.
      setHex(dec.toString(16).toUpperCase());
    } else if (decimal === '') {            // Si el campo está vacío
      setBinary('');                        // se limpian los otros dos.
      setHex('');   
    }
  }

    if (lastEdited === 'binary') {
    if (/^[01]+$/.test(binary)) {
      const dec = parseInt(binary, 2);
      setDecimal(dec.toString(10));
      setHex(dec.toString(16).toUpperCase());
    } else if (binary === '') {
      setDecimal('');
      setHex('');
    }
  }

    if (lastEdited === 'hex') {
    if (/^[0-9A-F]+$/i.test(hex)) {
      const dec = parseInt(hex, 16);
      setDecimal(dec.toString(10));
      setBinary(dec.toString(2));
    } else if (hex === '') {
      setDecimal('');
      setBinary('');
    }
  }
    } catch (error) {
      // Puedes mostrar un mensaje de error si el input no es válido
    }
  }, [decimal, binary, hex, lastEdited]);       // Esto se llama array de dependencias. Le dice a React: “ejecuta este código cada vez que alguno de estos valores cambie”.

  // Funcion para poner el color del borde dependiendo del valor
    function getInputClass(validState) {
        if (validState === null) return '';       // gris por defecto
        if (validState === true) return 'valid';  // verde
        return 'invalid';                         // rojo
    }


    return (
        <>
        <h1>Convertidor</h1>
        <div className="converter-container">
      <input
        type="text"
        placeholder="Decimal"
        value={decimal}

        onChange={(e) => {
        const value = e.target.value;
        setDecimal(value);
        setLastEdited('decimal');
        setDecimalValid(/^\d+$/.test(value)); // Solo dígitos
        }}
        className={getInputClass(isDecimalValid)}
      />
      <input
        type="text"
        placeholder="Binario"
        value={binary}
        
        onChange={(e) => {
        const value = e.target.value;
        setBinary(value);
        setLastEdited('binary');
        setBinaryValid(/^[01]+$/.test(value)); // Solo 0 y 1
        }}
        className={getInputClass(isBinaryValid)}
      />
      <input
        type="text"
        placeholder="Hexadecimal"
        value={hex}

        onChange={(e) => {
        const value = e.target.value.toUpperCase();
        setHex(value);
        setLastEdited('hex');
        setHexValid(/^[0-9A-F]+$/.test(value)); // Solo dígitos y letras A-F
        }}
        className={getInputClass(isHexValid)}
      />
    </div>
    <div className="floating-bits">
        <div className="bit" id="bit0">0</div>
        <div className="bit" id="bit1">1</div>
    </div>

        
    </>
    )
}