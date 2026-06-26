/**
 * NokotaSymbol — SVG fiel al símbolo oficial de NOKTA.
 *
 * Trazado basado en el logo de tentáculos: 4 brazos (central alto que
 * curva a la derecha, exterior izquierdo, exterior derecho, interior corto)
 * con ventosas en la cara cóncava de cada brazo. Base ovalada abajo.
 *
 * Uso:
 *   <NokotaSymbol className="h-24 w-24 text-petrol" />
 *   <NokotaSymbol className="h-7 w-7 text-petrol-glow" />  ← navbar
 *
 * Color: controlado con `text-*` (currentColor en paths).
 * Ventosas: anillo blanco exterior + relleno currentColor interior.
 *
 * Para reemplazar con el SVG oficial del diseñador:
 *   <img src="/images/nokta/nokta-symbol.svg" … />
 */
interface NokotaSymbolProps {
  className?: string;
}

export function NokotaSymbol({ className = "" }: NokotaSymbolProps) {
  return (
    <svg
      viewBox="0 0 200 230"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* ─── BRAZOS / TENTÁCULOS ──────────────────────────── */}

      {/* Brazo central — el más alto, sube y curva fuertemente a la derecha, espiral en punta */}
      <path d="
        M 87 220
        C 81 196 73 168 76 140
        C 79 114 88 92 97 68
        C 104 49 112 32 124 19
        C 130 12 138 7 145 9
        C 153 12 157 22 153 33
        C 149 43 139 48 130 50
        C 121 52 113 50 106 52
        C 99 55 94 65 89 81
        C 84 99 81 122 81 145
        C 81 168 85 192 92 218
        Z
      "/>

      {/* Brazo exterior izquierdo — va abajo-izquierda, espiral en punta izquierda */}
      <path d="
        M 80 215
        C 67 204 51 192 37 177
        C 23 163 11 148 7 134
        C 3 120 8 109 16 106
        C 24 103 33 107 34 115
        C 26 117 21 125 26 134
        C 31 143 45 156 61 168
        C 73 178 82 187 86 200
        Z
      "/>

      {/* Brazo exterior derecho — espejo del izquierdo, va abajo-derecha */}
      <path d="
        M 120 215
        C 133 204 149 192 163 177
        C 177 163 189 148 193 134
        C 197 120 192 109 184 106
        C 176 103 167 107 166 115
        C 174 117 179 125 174 134
        C 169 143 155 156 139 168
        C 127 178 118 187 114 200
        Z
      "/>

      {/* Brazo interior corto — entre el central y el derecho, espiral pequeña */}
      <path d="
        M 107 218
        C 113 208 122 196 131 182
        C 140 169 148 157 152 145
        C 155 135 154 125 149 119
        C 144 113 136 112 131 118
        C 138 120 140 128 138 136
        C 135 145 128 159 121 173
        C 115 184 111 199 109 216
        Z
      "/>

      {/* Base ovalada — une todos los brazos en la parte inferior */}
      <path d="
        M 71 218
        C 68 225 80 232 100 232
        C 120 232 132 225 129 218
        C 121 222 112 225 100 225
        C 88 225 79 222 71 218
        Z
      "/>

      {/* ─── VENTOSAS ─────────────────────────────────────── */}
      {/* Cada ventosa: círculo blanco exterior + relleno currentColor interior */}
      {/* Posicionadas en la cara cóncava (interior) de cada brazo */}

      {/* Brazo central — cara interna izquierda, de abajo a arriba */}
      <circle cx="83"  cy="202" r="5.5" fill="white"/><circle cx="83"  cy="202" r="2.8" fill="currentColor"/>
      <circle cx="82"  cy="183" r="6.5" fill="white"/><circle cx="82"  cy="183" r="3.3" fill="currentColor"/>
      <circle cx="81"  cy="162" r="8"   fill="white"/><circle cx="81"  cy="162" r="4.1" fill="currentColor"/>
      <circle cx="80"  cy="141" r="9.5" fill="white"/><circle cx="80"  cy="141" r="4.9" fill="currentColor"/>
      <circle cx="81"  cy="120" r="10"  fill="white"/><circle cx="81"  cy="120" r="5.2" fill="currentColor"/>
      <circle cx="84"  cy="100" r="9"   fill="white"/><circle cx="84"  cy="100" r="4.6" fill="currentColor"/>
      <circle cx="88"  cy="81"  r="7.5" fill="white"/><circle cx="88"  cy="81"  r="3.8" fill="currentColor"/>
      <circle cx="95"  cy="63"  r="6"   fill="white"/><circle cx="95"  cy="63"  r="3"   fill="currentColor"/>
      <circle cx="104" cy="47"  r="5"   fill="white"/><circle cx="104" cy="47"  r="2.5" fill="currentColor"/>
      <circle cx="116" cy="33"  r="4"   fill="white"/><circle cx="116" cy="33"  r="2"   fill="currentColor"/>

      {/* Brazo exterior izquierdo — cara interna derecha */}
      <circle cx="20"  cy="118" r="3.5" fill="white"/><circle cx="20"  cy="118" r="1.8" fill="currentColor"/>
      <circle cx="33"  cy="136" r="4.5" fill="white"/><circle cx="33"  cy="136" r="2.3" fill="currentColor"/>
      <circle cx="50"  cy="153" r="5"   fill="white"/><circle cx="50"  cy="153" r="2.6" fill="currentColor"/>
      <circle cx="65"  cy="167" r="4.5" fill="white"/><circle cx="65"  cy="167" r="2.3" fill="currentColor"/>

      {/* Brazo exterior derecho — cara interna izquierda */}
      <circle cx="180" cy="118" r="3.5" fill="white"/><circle cx="180" cy="118" r="1.8" fill="currentColor"/>
      <circle cx="167" cy="136" r="4.5" fill="white"/><circle cx="167" cy="136" r="2.3" fill="currentColor"/>
      <circle cx="150" cy="153" r="5"   fill="white"/><circle cx="150" cy="153" r="2.6" fill="currentColor"/>
      <circle cx="135" cy="167" r="4.5" fill="white"/><circle cx="135" cy="167" r="2.3" fill="currentColor"/>

      {/* Brazo interior corto */}
      <circle cx="140" cy="128" r="3"   fill="white"/><circle cx="140" cy="128" r="1.5" fill="currentColor"/>
      <circle cx="137" cy="145" r="3.5" fill="white"/><circle cx="137" cy="145" r="1.8" fill="currentColor"/>
      <circle cx="133" cy="161" r="3"   fill="white"/><circle cx="133" cy="161" r="1.5" fill="currentColor"/>
    </svg>
  );
}
