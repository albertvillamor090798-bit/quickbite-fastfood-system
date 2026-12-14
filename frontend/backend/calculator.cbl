       IDENTIFICATION DIVISION.
       PROGRAM-ID. CALCULATOR.

       DATA DIVISION.
       WORKING-STORAGE SECTION.

       01 BURGER-QTY  PIC 999.
       01 FRIES-QTY   PIC 999.
       01 CHICKEN-QTY PIC 999.

       01 TOTAL PIC 99999 VALUE 0.

       PROCEDURE DIVISION.

           ACCEPT BURGER-QTY.
           ACCEPT FRIES-QTY.
           ACCEPT CHICKEN-QTY.

           COMPUTE TOTAL =
               (BURGER-QTY * 120)
               +
               (FRIES-QTY * 60)
               +
               (CHICKEN-QTY * 150)

           DISPLAY TOTAL

           STOP RUN.
