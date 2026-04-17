%{
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Declarations for flex/bison
extern int yylex();
void yyerror(const char *s);

// Struct for Tree Node
typedef struct Node {
    char *name;
    struct Node *left;
    struct Node *right;
} Node;

Node* make_node(const char* name, Node* left, Node* right) {
    Node* n = (Node*)malloc(sizeof(Node));
    n->name = strdup(name);
    n->left = left;
    n->right = right;
    return n;
}

Node* make_leaf(const char* name) {
    return make_node(name, NULL, NULL);
}

// Global tokens array
char tokens[10000] = "[";
int token_count = 0;

void add_token(const char* type, const char* value) {
    if (token_count > 0) strcat(tokens, ", ");
    strcat(tokens, "{\"type\": \"");
    strcat(tokens, type);
    strcat(tokens, "\", \"value\": \"");
    strcat(tokens, value);
    strcat(tokens, "\"}");
    token_count++;
}

double final_result = 0;
Node* final_tree = NULL;
char error_msg[256] = "";

void print_json();
void print_tree(Node* n);
%}

%union {
    double dval;
    struct Node* nd;
    struct {
        double val;
        struct Node* nd;
    } expr;
}

%token <dval> NUMBER
%type <expr> E T F

%left '+' '-'
%left '*' '/'
%nonassoc UMINUS

%%
program:
    E {
        final_result = $1.val;
        final_tree = $1.nd;
    }
    ;

E:
    E '+' T {
        $$.val = $1.val + $3.val;
        $$.nd = make_node("+", $1.nd, $3.nd);
    }
    | E '-' T {
        $$.val = $1.val - $3.val;
        $$.nd = make_node("-", $1.nd, $3.nd);
    }
    | T { $$ = $1; }
    ;

T:
    T '*' F {
        $$.val = $1.val * $3.val;
        $$.nd = make_node("*", $1.nd, $3.nd);
    }
    | T '/' F {
        if ($3.val == 0) {
            yyerror("Division by zero");
            $$.val = 0;
            $$.nd = make_node("/", $1.nd, $3.nd);
        } else {
            $$.val = $1.val / $3.val;
            $$.nd = make_node("/", $1.nd, $3.nd);
        }
    }
    | F { $$ = $1; }
    ;

F:
    '(' E ')' { $$ = $2; }
    | '-' F %prec UMINUS {
        $$.val = -$2.val;
        $$.nd = make_node("- (unary)", $2.nd, NULL);
    }
    | NUMBER {
        $$.val = $1;
        char buf[32];
        snprintf(buf, sizeof(buf), "%g", $1);
        $$.nd = make_leaf(buf);
    }
    ;

%%

void yyerror(const char *s) {
    if (strlen(error_msg) == 0) {
        strncpy(error_msg, s, sizeof(error_msg)-1);
    }
}

void print_tree(Node* n) {
    if (!n) {
        printf("null");
        return;
    }
    printf("{\"name\": \"%s\"", n->name);
    if (n->left || n->right) {
        printf(", \"children\": [");
        if (n->left) print_tree(n->left);
        if (n->left && n->right) printf(", ");
        if (n->right) print_tree(n->right);
        printf("]");
    }
    printf("}");
}

void print_json() {
    printf("{\n");
    printf("  \"tokens\": %s],\n", tokens);
    
    printf("  \"tree\": ");
    if (final_tree) {
        print_tree(final_tree);
    } else {
        printf("null");
    }
    printf(",\n");
    
    if (strlen(error_msg) > 0) {
        printf("  \"result\": null,\n");
        printf("  \"error\": \"%s\"\n", error_msg);
    } else {
        printf("  \"result\": %g,\n", final_result);
        printf("  \"error\": null\n");
    }
    printf("}\n");
}

int main(int argc, char **argv) {
    yyparse();
    print_json();
    return 0;
}
