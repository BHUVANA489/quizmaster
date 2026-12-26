import extra from './extra'
// Format: [question, correct, wrong, wrong, wrong, explanation]
export const categories=[
{id:'html',name:'HTML',level:'Easy',desc:'Structure and semantics of web pages.'},
{id:'css',name:'CSS',level:'Medium',desc:'Layout, selectors and styling.'},
{id:'js',name:'JavaScript',level:'Hard',desc:'Language basics and behaviour.'},
{id:'react',name:'React JS',level:'Medium',desc:'Components, hooks and state.'},
{id:'java',name:'Core Java',level:'Medium',desc:'Objects, classes and the JVM.'},
{id:'c',name:'C',level:'Medium',desc:'Pointers, memory and syntax.'},
{id:'cpp',name:'C++',level:'Hard',desc:'Classes, templates and the STL.'},
{id:'python',name:'Python',level:'Easy',desc:'Syntax, data types and functions.'}]
export const questions={
html:[
['HTML stands for?','HyperText Markup Language','HighText Machine Language','Hyperlink Tool Markup Language','Home Text Markup Language','It marks up hypertext documents.'],
['Tag for the largest heading?','<h1>','<h6>','<head>','<title>','h1 is the top level.'],
['Tag that creates a link?','<a>','<link>','<href>','<nav>','<a> with href makes a hyperlink.'],
['Image text alternative attribute?','alt','title','src','name','alt describes the image.'],
['Tag for an ordered list?','<ol>','<ul>','<li>','<dl>','ol means ordered list.'],
['Element for main navigation?','<nav>','<menuitem>','<navigate>','<dir>','nav is semantic navigation.'],
['Tag for a line break?','<br>','<lb>','<break>','<hr>','br breaks a line.'],
['Input type that hides characters?','password','hidden','secret','text','password masks typing.'],
['HTML5 doctype?','<!DOCTYPE html>','<!DOCTYPE HTML5>','<doctype html5>','<!HTML>','HTML5 uses the short doctype.'],
['Tag for a table row?','<tr>','<td>','<th>','<row>','tr is table row.']],
css:[
['CSS stands for?','Cascading Style Sheets','Creative Style System','Computer Styled Sections','Colorful Style Sheets','Rules cascade.'],
['Property for text color?','color','font-color','text-color','foreground','color sets text color.'],
['Selector for an id?','#name','.name','*name','@name','# targets ids.'],
['Space inside an element border?','padding','margin','gap','outline','Padding is inside the border.'],
['Enables flexbox?','display: flex','flex: on','position: flex','layout: flex','Set on the container.'],
['Unit relative to root font size?','rem','em','px','pt','rem means root em.'],
['Property for stacking order?','z-index','order','layer','depth','Higher z-index is on top.'],
['At-rule for responsive styles?','@media','@screen','@responsive','@query','Media queries.'],
['Rounds corners?','border-radius','corner-radius','border-round','radius','border-radius curves corners.'],
['Highest specificity?','Inline style','Class selector','Element selector','Universal selector','Inline beats selectors.']],
js:[
['Declares a constant?','const','let','var','static','const cannot be reassigned.'],
['typeof null returns?','"object"','"null"','"undefined"','"number"','A long-standing language quirk.'],
['Strict equality operator?','===','==','=','!=','No type coercion.'],
['Adds to the end of an array?','push()','pop()','shift()','unshift()','push appends.'],
['Returns a new transformed array?','map()','forEach()','find()','some()','map returns a new array.'],
['Parses a JSON string?','JSON.parse()','JSON.stringify()','JSON.read()','JSON.object()','parse converts text to values.'],
['Result of 2 + "2"?','"22"','4','NaN','Error','Number is converted to string.'],
['Keyword that waits for a promise?','await','yield','defer','wait','await pauses an async function.'],
['A closure is?','A function retaining its outer scope','A closed loop','A private class','An error handler','It remembers outer variables.'],
['Value of an unassigned variable?','undefined','null','0','""','Default is undefined.']],
react:[
['Hook that holds component state?','useState','useEffect','useRef','useMemo','useState returns a value and its setter.'],
['What is JSX?','A syntax extension for JavaScript','A database','A CSS framework','A server','It describes UI inside JavaScript.'],
['How is data passed to a child?','props','state only','cookies','selectors','Parents pass props.'],
['Hook for side effects?','useEffect','useState','useId','useContext','Effects synchronize with outside systems.'],
['What helps React identify list items?','key','id only','index()','ref','Keys keep items stable.']],
java:[
['What runs Java bytecode?','JVM','JDK editor','Compiler only','BIOS','The Java Virtual Machine runs bytecode.'],
['Keyword to inherit a class?','extends','implements','inherits','super','extends creates a subclass.'],
['Which is a primitive type?','int','String','Integer','Array','int is not an object.'],
['Entry point method?','main','start','run','init','Execution starts in main.'],
['Keyword preventing reassignment?','final','static','const','fixed','final variables are assigned once.']],
c:[
['Operator that gets an address?','&','*','->','%','& is address-of.'],
['Function that allocates heap memory?','malloc','alloc_new','printf','sizeof','malloc is declared in stdlib.h.'],
['Format specifier for int?','%d','%f','%c','%s','%d prints a signed integer.'],
['First array index?','0','1','-1','Any','Arrays are zero based.'],
['C strings end with?','\\0','\\n','a period','EOF','A null character ends the string.']],
cpp:[
['Who created C++?','Bjarne Stroustrup','Dennis Ritchie','James Gosling','Guido van Rossum','He began it at Bell Labs.'],
['Operator that allocates an object?','new','malloc only','create','alloc','new allocates and constructs.'],
['Default member access in a class?','private','public','protected','global','struct defaults to public instead.'],
['Which is an STL dynamic array?','std::vector','std::map','std::set','std::pair','vector resizes itself.'],
['Feature for generic code?','Templates','Macros only','Namespaces','Friends','Templates work across types.']],
python:[
['Keyword that defines a function?','def','func','function','lambda def','def starts a function definition.'],
['Which type is immutable?','tuple','list','dict','set','A tuple cannot be changed.'],
['What does len([1,2,3]) return?','3','2','6','1','len counts the items.'],
['Symbol that starts a comment?','#','//','/*','--','# comments out the rest of the line.'],
['Result of 7 // 2?','3','3.5','4','1','// is floor division.']]}

for(const k in extra)questions[k].push(...extra[k])
