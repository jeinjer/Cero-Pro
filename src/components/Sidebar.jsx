import React from 'react';

export default function Sidebar() {
  return (
    <section className="h-auto md:h-full bg-white flex flex-col border-b md:border-b-0 md:border-r border-zinc-200 relative overflow-hidden">

      {/* Decorative corner accents */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute top-6 right-5 w-4 h-4 border-t-2 border-r-2 border-black/25" />
        <div className="absolute top-6 left-5 w-4 h-4 border-t-2 border-l-2 border-black/25" />
        <div className="absolute bottom-6 right-5 w-4 h-4 border-b-2 border-r-2 border-black/25" />
        <div className="absolute bottom-6 left-5 w-4 h-4 border-b-2 border-l-2 border-black/25" />
      </div>

      <div className="p-5 md:p-6 flex flex-col h-full items-center justify-center text-center relative z-10">
        <div className="flex flex-col space-y-8 w-full items-center">

          {/* Logo */}
          <div className="border-b-4 border-black pb-6 w-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 637 151"
              role="img"
              aria-label="CERO FM 97.1 logo"
              className="w-full h-auto text-black mx-auto"
            >
              <path
                d="M 315 23 L 315 129 L 316 130 L 334 130 L 335 129 L 335 106 L 336 105 L 336 94 L 338 92 L 389 92 L 391 93 L 394 96 L 394 97 L 398 100 L 398 101 L 404 107 L 404 108 L 409 113 L 409 114 L 424 130 L 446 130 L 448 129 L 447 126 L 446 126 L 441 121 L 441 120 L 417 94 L 417 93 L 419 91 L 421 91 L 425 88 L 427 88 L 431 86 L 434 83 L 438 81 L 438 79 L 441 76 L 441 74 L 442 73 L 442 70 L 443 69 L 443 66 L 444 65 L 444 47 L 441 41 L 441 39 L 438 36 L 438 34 L 435 31 L 434 31 L 428 26 L 426 26 L 425 25 L 423 25 L 419 23 L 411 22 L 410 21 L 346 21 L 345 22 L 316 22 Z M 335 43 L 338 40 L 413 40 L 417 43 L 420 44 L 423 47 L 423 49 L 424 50 L 424 56 L 425 57 L 425 60 L 424 61 L 424 64 L 423 66 L 418 72 L 416 72 L 415 73 L 411 73 L 410 74 L 349 74 L 348 75 L 340 75 L 339 74 L 336 74 L 335 73 Z M 174 23 L 174 44 L 175 45 L 175 70 L 174 71 L 174 129 L 175 130 L 284 130 L 285 129 L 284 128 L 285 126 L 285 113 L 284 112 L 215 112 L 214 111 L 196 112 L 194 110 L 195 108 L 195 96 L 194 95 L 194 92 L 195 91 L 195 85 L 197 83 L 274 83 L 275 82 L 278 82 L 278 81 L 276 80 L 276 78 L 278 75 L 278 68 L 277 66 L 275 65 L 206 65 L 205 64 L 196 64 L 195 63 L 195 56 L 194 55 L 194 42 L 196 40 L 284 40 L 285 39 L 285 23 L 283 21 L 185 21 L 184 22 L 180 22 L 178 21 Z M 27 38 L 24 44 L 23 50 L 22 51 L 22 68 L 21 69 L 21 85 L 22 86 L 22 100 L 23 101 L 24 107 L 26 109 L 27 113 L 34 121 L 35 121 L 38 124 L 46 128 L 49 128 L 50 129 L 60 129 L 61 130 L 142 130 L 143 129 L 145 129 L 145 113 L 144 112 L 65 112 L 64 111 L 57 111 L 56 110 L 54 110 L 50 108 L 46 104 L 46 103 L 43 99 L 43 97 L 42 96 L 42 91 L 41 90 L 41 63 L 42 62 L 42 56 L 43 55 L 43 52 L 50 44 L 54 42 L 57 42 L 60 40 L 144 40 L 145 39 L 145 29 L 146 28 L 146 24 L 144 21 L 65 21 L 64 22 L 60 22 L 59 23 L 49 24 L 48 25 L 42 26 L 38 29 L 35 30 Z"
                fill="#0EA5E9"
                fillRule="evenodd"
              />
              <path
                d="M 549 91 L 548 92 L 548 94 L 549 95 L 551 95 L 552 94 L 552 92 L 551 91 Z M 560 78 L 557 81 L 556 81 L 555 83 L 559 86 L 559 94 L 560 95 L 563 95 L 564 94 L 564 79 L 563 78 Z M 521 81 L 521 86 L 522 88 L 525 90 L 527 89 L 529 90 L 529 91 L 527 93 L 524 93 L 523 92 L 522 93 L 522 94 L 524 96 L 526 95 L 529 95 L 532 92 L 532 90 L 533 89 L 533 83 L 534 82 L 538 82 L 540 81 L 541 82 L 541 84 L 536 93 L 537 95 L 540 95 L 545 85 L 545 83 L 546 82 L 546 79 L 545 78 L 535 78 L 534 80 L 532 81 L 529 78 L 524 78 Z M 524 83 L 526 81 L 527 81 L 529 83 L 529 85 L 528 86 L 526 86 L 524 84 Z M 529 53 L 529 67 L 530 68 L 532 67 L 532 63 L 533 62 L 537 62 L 538 61 L 537 59 L 535 60 L 533 60 L 531 58 L 531 57 L 534 54 L 538 54 L 539 53 L 541 54 L 541 56 L 542 57 L 542 65 L 541 66 L 542 68 L 544 67 L 544 65 L 545 64 L 546 64 L 547 66 L 549 68 L 550 68 L 551 67 L 552 62 L 554 59 L 556 60 L 555 67 L 556 68 L 558 67 L 558 53 L 557 52 L 555 52 L 553 55 L 553 57 L 550 61 L 549 61 L 547 59 L 546 57 L 546 55 L 544 52 L 542 52 L 541 53 L 539 53 L 538 52 L 530 52 Z M 478 35 L 477 37 L 477 39 L 475 41 L 475 43 L 474 44 L 474 50 L 473 51 L 473 59 L 471 63 L 471 98 L 473 101 L 473 105 L 474 106 L 474 109 L 475 111 L 485 123 L 495 128 L 502 128 L 503 129 L 522 129 L 523 130 L 582 130 L 583 129 L 583 127 L 569 113 L 513 113 L 512 112 L 505 112 L 503 110 L 498 108 L 495 105 L 493 101 L 493 98 L 492 97 L 492 93 L 490 90 L 490 59 L 492 57 L 493 50 L 498 44 L 494 40 L 494 39 L 492 38 L 484 30 L 483 30 Z M 510 23 L 511 26 L 525 40 L 579 40 L 580 41 L 582 41 L 583 42 L 585 42 L 586 43 L 588 43 L 590 44 L 595 50 L 596 52 L 596 56 L 597 57 L 597 95 L 596 96 L 596 100 L 594 104 L 591 107 L 591 109 L 602 120 L 605 120 L 610 115 L 612 111 L 612 109 L 615 105 L 615 101 L 616 100 L 616 92 L 617 91 L 617 61 L 616 60 L 616 55 L 615 54 L 615 47 L 614 46 L 614 44 L 612 42 L 612 39 L 610 35 L 606 31 L 605 29 L 604 29 L 601 26 L 599 26 L 596 24 L 592 24 L 589 22 L 511 22 Z"
                fill="currentColor"
                fillRule="evenodd"
              />
            </svg>
          </div>

          {/* Info */}
          <div className="text-black w-full font-mono">
            <p className="text-xs md:text-sm uppercase tracking-wider font-black opacity-80">
              VILLA CARLOS PAZ
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
