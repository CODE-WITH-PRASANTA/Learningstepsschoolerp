
import React from "react";
import "./Underrustication.css";

const Underrustication = ({
  title = "No Birthday Found",
  description = "No students have a birthday on the selected date.",
}) => {

  // =====================================
  // ADD YOUR CONTENT HERE
  // =====================================

  const content = null;

  // Example:
  // const content = <p>jhygsd</p>;

  // If content exists, show only content
  if (content !== null && content !== undefined && content !== false) {
    return <>{content}</>;
  }

  // =====================================
  // EMPTY STATE - SHOW DOLL
  // =====================================

  return (
    <div className="underRustication">

      <div className="underRustication__illustration">

        <svg
          className="underRustication__doll"
          viewBox="0 0 260 360"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Data not found illustration"
        >

          {/* Speech Banner */}
          <g transform="rotate(-8 130 42)">
            <rect
              x="38"
              y="8"
              width="184"
              height="70"
              rx="14"
              fill="#3478F6"
            />

            <text
              x="130"
              y="38"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="19"
              fontWeight="700"
            >
              Oops!
            </text>

            <text
              x="130"
              y="60"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="14"
              fontWeight="600"
            >
              Data Not Found
            </text>
          </g>

          {/* Hair Behind Body */}
          <path
            d="M82 120 C75 75 92 70 130 70
            C170 70 187 100 177 160
            L169 206 L89 206 Z"
            fill="#20212B"
          />

          {/* Face */}
          <ellipse
            cx="130"
            cy="126"
            rx="43"
            ry="53"
            fill="#F7B39C"
          />

          {/* Front Hair */}
          <path
            d="M88 121 C88 82 110 70 133 76
            C155 78 175 98 174 132
            C157 119 146 106 137 91
            C125 110 108 119 88 121Z"
            fill="#20212B"
          />

          {/* Ears */}
          <ellipse cx="87" cy="133" rx="7" ry="10" fill="#F7B39C" />
          <ellipse cx="173" cy="133" rx="7" ry="10" fill="#F7B39C" />

          {/* Eyes */}
          <ellipse cx="114" cy="128" rx="3.5" ry="5" fill="#25242A" />
          <ellipse cx="146" cy="128" rx="3.5" ry="5" fill="#25242A" />

          {/* Cheeks */}
          <ellipse cx="99" cy="145" rx="7" ry="6" fill="#F08F91" />
          <ellipse cx="161" cy="145" rx="7" ry="6" fill="#F08F91" />

          {/* Smile */}
          <path
            d="M120 151 Q130 160 140 151"
            stroke="#C75F65"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />

          {/* Neck */}
          <path
            d="M119 169 L119 188 L141 188 L141 169"
            fill="#F7B39C"
          />

          {/* Arms */}
          <path
            d="M96 185 L75 207 L58 244 L71 252
            L101 216 L111 194Z"
            fill="#F7B39C"
          />

          <path
            d="M164 185 L184 210 L203 240 L190 251
            L161 218 L150 195Z"
            fill="#F7B39C"
          />

          {/* Blue Shirt */}
          <path
            d="M104 178 L119 183 L130 198
            L141 183 L156 178 L169 190
            L182 251 L78 251 L91 190Z"
            fill="#55A6F8"
          />

          {/* Shirt Collar */}
          <path
            d="M111 182 L130 205 L149 182"
            stroke="#FFFFFF"
            strokeWidth="3"
            fill="none"
          />

          {/* Pants */}
          <path
            d="M91 251 L169 251 L159 320
            L137 320 L130 272 L122 320
            L101 320Z"
            fill="#2452A4"
          />

          {/* Shoes */}
          <path
            d="M101 316 L123 316 L117 339
            L91 339 Q85 333 92 325Z"
            fill="#25252A"
          />

          <path
            d="M137 316 L159 316 L170 339
            L143 339 Q136 334 137 326Z"
            fill="#25252A"
          />

          {/* Clipboard */}
          <g transform="rotate(-10 68 234)">
            <rect
              x="49"
              y="211"
              width="27"
              height="46"
              fill="#FFFFFF"
              stroke="#D6E5FF"
              strokeWidth="2"
            />

            <path
              d="M54 224 H70 M54 231 H67"
              stroke="#91BFFF"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>

          {/* Ground Shadow */}
          <ellipse
            cx="130"
            cy="349"
            rx="72"
            ry="10"
            fill="#E8F1FF"
          />

        </svg>

      </div>

      {/* Empty State Text */}
      <div className="underRustication__content">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

    </div>
  );
};

export default Underrustication;
