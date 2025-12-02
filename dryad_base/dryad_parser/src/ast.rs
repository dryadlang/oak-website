// crates/dryad_parser/src/ast.rs
use dryad_errors::SourceLocation;

#[derive(Debug, Clone)]
pub enum Stmt {
    Expression(Expr, SourceLocation),
    VarDeclaration(String, Option<Expr>, SourceLocation), // nome, valor opcional
    ConstDeclaration(String, Expr, SourceLocation),       // nome, valor obrigatório
    Assignment(String, Expr, SourceLocation),             // nome, valor
    PropertyAssignment(Expr, String, Expr, SourceLocation), // object, property, value
    IndexAssignment(Expr, Expr, Expr, SourceLocation),    // array/object, index, value
    Block(Vec<Stmt>, SourceLocation),                    // { stmt1; stmt2; ... }
    If(Expr, Box<Stmt>, SourceLocation),                 // if (condição) { bloco }
    IfElse(Expr, Box<Stmt>, Box<Stmt>, SourceLocation),  // if (condição) { bloco } else { bloco }
    While(Expr, Box<Stmt>, SourceLocation),              // while (condição) { bloco }
    DoWhile(Box<Stmt>, Expr, SourceLocation),            // do { bloco } while (condição);
    For(Option<Box<Stmt>>, Option<Expr>, Option<Box<Stmt>>, Box<Stmt>, SourceLocation), // for (init; condition; update) { body }
    ForEach(String, Expr, Box<Stmt>, SourceLocation),    // for var in iterable { body }
    Break(SourceLocation),                               // break;
    Continue(SourceLocation),                            // continue;
    Try(Box<Stmt>, Option<(String, Box<Stmt>)>, Option<Box<Stmt>>, SourceLocation), // try { } catch (var) { } finally { }
    Throw(Expr, SourceLocation),                         // throw expression;
    FunctionDeclaration(String, Vec<String>, Box<Stmt>, SourceLocation), // function name(params...) { body }
    AsyncFunctionDeclaration(String, Vec<String>, Box<Stmt>, SourceLocation), // async function name(params...) { body }
    ThreadFunctionDeclaration(String, Vec<String>, Box<Stmt>, SourceLocation), // thread function name(params...) { body }
    ClassDeclaration(String, Option<String>, Vec<ClassMember>, SourceLocation), // class Name [extends Parent] { members... }
    Export(Box<Stmt>, SourceLocation),                   // export statement
    Use(String, SourceLocation),                         // use "module/path"
    Import(ImportKind, String, SourceLocation),          // import statement
    Return(Option<Expr>, SourceLocation),                // return [expression];
    NativeDirective(String, SourceLocation),             // #<module_name>
}

#[derive(Debug, Clone)]
pub enum ImportKind {
    Named(Vec<String>),                  // import { func1, func2 } from "module"
    Namespace(String),                   // import * as name from "module"
    SideEffect,                          // import "module"
}

#[derive(Debug, Clone)]
pub enum Expr {
    Literal(Literal, SourceLocation),
    Binary(Box<Expr>, String, Box<Expr>, SourceLocation),
    Unary(String, Box<Expr>, SourceLocation),
    Variable(String, SourceLocation),
    Call(Box<Expr>, Vec<Expr>, SourceLocation),
    PostIncrement(Box<Expr>, SourceLocation),             // x++
    PostDecrement(Box<Expr>, SourceLocation),             // x--
    PreIncrement(Box<Expr>, SourceLocation),              // ++x
    PreDecrement(Box<Expr>, SourceLocation),              // --x
    Array(Vec<Expr>, SourceLocation),                     // [expr1, expr2, ...]
    Tuple(Vec<Expr>, SourceLocation),                     // (expr1, expr2, ...)
    Index(Box<Expr>, Box<Expr>, SourceLocation),          // array[index]
    TupleAccess(Box<Expr>, usize, SourceLocation),        // tuple.index
    Lambda(Vec<String>, Box<Expr>, SourceLocation),       // (params...) => expr
    This(SourceLocation),                                 // this
    Super(SourceLocation),                                // super
    MethodCall(Box<Expr>, String, Vec<Expr>, SourceLocation), // object.method(args...)
    PropertyAccess(Box<Expr>, String, SourceLocation),    // object.property
    ClassInstantiation(String, Vec<Expr>, SourceLocation), // ClassName(args...)
    ObjectLiteral(Vec<ObjectProperty>, SourceLocation),   // { key: value, method() { ... } }
    Await(Box<Expr>, SourceLocation),                     // await expr
    ThreadCall(Box<Expr>, Vec<Expr>, SourceLocation),     // thread(func, args...)
    MutexCreation(SourceLocation),                        // mutex()
}

#[derive(Debug, Clone)]
pub enum Literal {
    Number(f64),
    String(String),
    Bool(bool),
    Null,
}

#[derive(Debug, Clone)]
pub enum ObjectProperty {
    Property(String, Expr),                     // key: value
    Method(String, Vec<String>, Box<Stmt>),     // key() { ... }
}

#[derive(Debug, Clone)]
pub struct Program {
    pub statements: Vec<Stmt>,
}

#[derive(Debug, Clone)]
pub enum ClassMember {
    Method(Visibility, bool, String, Vec<String>, Box<Stmt>), // visibility, is_static, name, params, body
    AsyncMethod(Visibility, bool, String, Vec<String>, Box<Stmt>), // visibility, is_static, name, params, body
    Property(Visibility, bool, String, Option<Expr>),         // visibility, is_static, name, default_value
}

#[derive(Debug, Clone)]
pub enum Visibility {
    Public,
    Private,
    Protected,
}

impl Default for Visibility {
    fn default() -> Self {
        Visibility::Public
    }
}
