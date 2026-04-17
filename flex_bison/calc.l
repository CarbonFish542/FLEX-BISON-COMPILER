%{
#include "calc.tab.h"
#include <stdlib.h>

void add_token(const char* type, const char* value);
%}

%%

[ \t\n\r]+     { /* ignore whitespace */ }
[0-9]+(\.[0-9]+)? {
    yylval.dval = atof(yytext);
    add_token("NUMBER", yytext);
    return NUMBER;
}
"+" { add_token("PLUS", "+"); return '+'; }
"-" { add_token("MINUS", "-"); return '-'; }
"*" { add_token("MULTIPLY", "*"); return '*'; }
"/" { add_token("DIVIDE", "/"); return '/'; }
"(" { add_token("Left Parentheses", "("); return '('; }
")" { add_token("Right Parentheses", ")"); return ')'; }
.   { 
    char buf[2];
    buf[0] = yytext[0]; buf[1] = 0;
    add_token("UNKNOWN", buf); 
    return yytext[0]; 
}

%%
int yywrap() {
    return 1;
}
