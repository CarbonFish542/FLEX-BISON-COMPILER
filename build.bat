@echo off
echo Building flex and bison into executable...
cd flex_bison
bison -d calc.y
flex calc.l
gcc calc.tab.c lex.yy.c -o calc.exe
if %ERRORLEVEL% EQU 0 (
    echo Build Successful. Executable is at flex_bison\calc.exe
) else (
    echo Build Failed. Check the errors above.
)
cd ..
