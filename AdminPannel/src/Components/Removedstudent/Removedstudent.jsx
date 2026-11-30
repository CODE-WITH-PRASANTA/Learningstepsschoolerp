
import React from "react";
import "./Removedstudent.css";

const Removedstudent = ({
  title = "Remove Student Not Found",
  description = "No removed student records found in the selected class, stream and section.",
  children,
}) => {

  const EmptyStudentIllustration = () => (
    <svg
      className="removedStudent__illustration"
      viewBox="0 0 300 340"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Girl holding a paper with an Oops data not found message"
    >
      {/* Ground shadow */}
      <ellipse
        cx="150"
        cy="328"
        rx="75"
        ry="10"
        fill="#E1F1FF"
      />

      {/* Oops message banner */}
      <g transform="rotate(-8 150 43)">
        <rect
          x="18"
          y="8"
          width="264"
          height="91"
          rx="22"
          fill="#3478F6"
        />
        <text
          x="150"
          y="48"
          textAnchor="middle"
          fontSize="24"
          fontWeight="700"
          fill="#FFFFFF"
          fontFamily="Arial, sans-serif"
        >
          Oops!
        </text>
        <text
          x="150"
          y="76"
          textAnchor="middle"
          fontSize="16"
          fontWeight="700"
          fill="#FFFFFF"
          fontFamily="Arial, sans-serif"
        >
          Data Not Found
        </text>
      </g>

      {/* Hair behind head */}
      <path
        d="M91 126 Q72 72 116 91 Q151 62 190 100
           Q221 116 204 190 L197 265
           L177 291 L111 285 L97 226 Z"
        fill="#20212A"
      />

      {/* Neck */}
      <path
        d="M128 208 L128 239 L169 239 L169 205 Z"
        fill="#F7A88F"
      />

      {/* Face */}
      <path
        d="M91 132 Q89 91 148 88
           Q207 91 208 144
           Q208 208 166 231
           Q147 240 127 229
           Q91 207 91 132 Z"
        fill="#F7AE96"
      />

      {/* Hair top */}
      <path
        d="M88 153 Q72 100 111 87
           Q143 62 180 94
           Q222 117 211 180
           L207 185
           Q188 167 162 120
           Q143 155 99 169
           L95 163 Z"
        fill="#20212A"
      />

      {/* Hair left side */}
      <path
        d="M91 143 Q87 184 104 239
           L112 256 L105 175 Z"
        fill="#20212A"
      />

      {/* Hair right side */}
      <path
        d="M203 144 Q219 177 198 257
           L190 271 L187 181 Z"
        fill="#20212A"
      />

      {/* Ears */}
      <ellipse cx="91" cy="174" rx="12" ry="17" fill="#F7AE96" />
      <ellipse cx="211" cy="174" rx="12" ry="17" fill="#F7AE96" />

      {/* Eyes */}
      <ellipse cx="132" cy="170" rx="5" ry="8" fill="#20212A" />
      <ellipse cx="180" cy="170" rx="5" ry="8" fill="#20212A" />

      {/* Cheeks */}
      <ellipse cx="120" cy="197" rx="11" ry="8" fill="#EF8791" />
      <ellipse cx="191" cy="197" rx="11" ry="8" fill="#EF8791" />

      {/* Smile */}
      <path
        d="M140 210 Q157 226 174 210"
        stroke="#C76D70"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Arms */}
      <path
        d="M112 237 Q99 252 83 279
           L68 302 L79 310
           Q99 294 117 268 Z"
        fill="#F7AE96"
      />

      <path
        d="M190 235 Q211 250 220 280
           L235 305 L225 313
           Q205 296 195 270 Z"
        fill="#F7AE96"
      />

      {/* Blue dress */}
      <path
        d="M126 231 L108 239
           L94 263 L76 315
           L224 315 L205 260
           L188 238 L169 229
           L151 251 Z"
        fill="#509CF2"
      />

      {/* White collar */}
      <path
        d="M124 231 L151 264 L179 231"
        stroke="#FFFFFF"
        strokeWidth="5"
        fill="none"
        strokeLinejoin="round"
      />

      {/* Dark blue neckline */}
      <path
        d="M137 246 L151 261 L165 246"
        stroke="#2452A4"
        strokeWidth="3"
        fill="none"
      />

      {/* Dress bottom details */}
      <path
        d="M132 315 L151 282 L170 315"
        fill="#2452A4"
      />

      {/* Legs */}
      <path
        d="M125 313 L158 313 L143 340 L112 340 Z"
        fill="#2452A4"
      />

      <path
        d="M162 313 L190 313 L207 340 L173 340 Z"
        fill="#2452A4"
      />

      {/* Shoes */}
      <path
        d="M111 333 L143 333 L137 347 L105 347
           Q96 345 102 339 Z"
        fill="#20212A"
      />

      <path
        d="M175 333 L199 333 L214 347 L182 347
           Q172 346 175 333 Z"
        fill="#20212A"
      />

      {/* Paper in hand */}
      <g transform="rotate(-9 66 272)">
        <rect
          x="48"
          y="243"
          width="43"
          height="58"
          fill="#FFFFFF"
          stroke="#C5DCFF"
          strokeWidth="3"
        />
        <path
          d="M57 261 H81 M57 273 H78"
          stroke="#78ADFA"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

    </svg>
  );

  return (
    <div className="removedStudent">
      <div className="removedStudent__content">

        <EmptyStudentIllustration />

        <h2 className="removedStudent__title">
          {title}
        </h2>

        {description && (
          <p className="removedStudent__description">
            {description}
          </p>
        )}

        {children && (
          <div className="removedStudent__children">
            {children}
          </div>
        )}

      </div>
    </div>
  );
};

export default Removedstudent;
