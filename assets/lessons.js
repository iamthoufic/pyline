/* Lesson content. One object per lesson folder, matched by its two-digit number.

   Text fields use a tiny markdown: `code` and **bold**.
   Code and expected output use py`...`, which keeps backslashes exactly as typed.

   section.items can hold:
     "a paragraph"
     { code: py`...`, label: "Example" }
     { table: { head: [...], rows: [[...]] }, sheet: "Name" }   // sheet: also shown on the Revise page
     { note: "text", title: "Good to know" }
   quiz:  { q, code?, o: [options], a: index of the right option, why? }
   tasks: { t, start, expect, sol, hint? }   // expect is compared with the printed output */

const py = (s, ...v) => String.raw(s, ...v).replace(/^\n/, '');

window.LESSONS = [
/* ------------------------------------------------------------------ 01 */
{
  n: '01', slug: 'introduction', title: 'Introduction to Python', group: 'Getting started',
  short: 'What Python is, where it came from, and how an interpreter runs your code.',
  lede: 'Python is a high-level, interpreted language. You write instructions a person can read, and the interpreter carries them out one line at a time.',
  sections: [
    { h: 'What is Python?', items: [
      'Python is a **high-level programming language**: you write instructions in words and symbols that people can read, such as `print("Hello World")`, and Python turns them into something the computer can carry out.',
      'It is used for web back ends, data analysis, automation, AI and teaching, largely because its code reads almost like English.',
      { code: py`print("Hello World")`, label: 'Your first program' },
    ]},
    { h: 'Where it came from', items: [
      'Python was created by **Guido van Rossum**, a Dutch programmer. He started it as a hobby project over the Christmas holidays of 1989, while working at CWI, a research institute in Amsterdam, and released it in 1991.',
      'The name has nothing to do with snakes. It comes from the British comedy show Monty Python\'s Flying Circus, which van Rossum was a fan of.',
      { title: 'Common mix-up', note: 'Van Rossum did work at Google, from 2005 to 2012, but Python was already 14 years old when he joined.' },
    ]},
    { h: 'High-level and low-level languages', items: [
      { table: { head: ['Level', 'Easy to read for', 'Looks like'], rows: [
        ['High-level', 'People', '`print("Hi")`'],
        ['Low-level (machine code)', 'The processor', '`10110000 01100001`'],
      ]}},
      'Something has to translate one into the other. That job is done by a **compiler** or an **interpreter**.',
    ]},
    { h: 'Compiler or interpreter?', items: [
      { table: { head: ['', 'Compiler', 'Interpreter'], rows: [
        ['How it works', 'Translates the whole program first, then runs it', 'Reads and runs the program one line at a time'],
        ['Errors', 'Reported before anything runs', 'The program stops at the first line that fails'],
        ['Languages', 'C, C++, Rust', 'Python, Ruby'],
      ]}},
      'Python is an interpreted language, and you can watch it work line by line. Run this: the first line prints before the error stops the program.',
      { code: py`
print("This line runs")
print(score)      # score was never created: NameError
print("This line never runs")` },
      { title: 'Good to know', note: 'Python does read the whole file once before running it, to check the grammar. So a **syntax error** anywhere, such as a missing quote, stops the file before even line 1 runs. Errors like the `NameError` above only appear when Python reaches that line.' },
    ]},
  ],
  terms: [
    ['Python', 'A high-level, interpreted, general-purpose language created by Guido van Rossum and first released in 1991.'],
    ['High-level language', 'Code written for people to read, using words and symbols. Python is one.'],
    ['Machine code', 'The binary instructions (0s and 1s) a processor actually runs. Also called a low-level language.'],
    ['Compiler', 'A program that translates a whole source file into machine code before it runs.'],
    ['Interpreter', 'A program that reads source code and runs it statement by statement.'],
    ['Syntax error', 'Code that breaks the grammar of the language, so the file can\'t run at all.'],
    ['Runtime error', 'An error that happens while the program is running, at the line that fails.'],
  ],
  quiz: [
    { q: 'Who created Python?', o: ['Guido van Rossum', 'Dennis Ritchie', 'James Gosling', 'Bjarne Stroustrup'], a: 0, why: 'Dennis Ritchie created C, James Gosling Java and Bjarne Stroustrup C++.' },
    { q: 'Where does the name Python come from?', o: ['Monty Python\'s Flying Circus', 'A snake', 'An acronym', 'A Dutch word'], a: 0 },
    { q: 'What gets printed before the error?', code: py`
print("A")
print(b)
print("C")`, o: ['A', 'A and C', 'Nothing', 'C'], a: 0, why: 'Python runs line 1, then stops at line 2 because `b` doesn\'t exist. Line 3 never runs.' },
    { q: 'Which one translates the whole program before running it?', o: ['A compiler', 'An interpreter', 'The print function', 'A comment'], a: 0 },
  ],
  tasks: [
    { t: 'Print exactly `Hello, World!`', start: '# Write your code below\n', expect: 'Hello, World!', sol: 'print("Hello, World!")' },
  ],
},

/* ------------------------------------------------------------------ 02 */
{
  n: '02', slug: 'comments', title: 'Comments', group: 'Getting started',
  short: 'Notes for people that Python skips: #, commenting out, docstrings.',
  lede: 'Comments are notes for people. The interpreter skips them, so they never change what your program does.',
  sections: [
    { h: 'Single-line comments', items: [
      'A comment starts with `#`. Python ignores everything from the `#` to the end of the line.',
      { code: py`
# This whole line is a comment
print("This is a print statement.")  # a comment can also follow code` },
    ]},
    { h: 'Commenting out code', items: [
      'Put `#` in front of a line to switch it off without deleting it. This is handy when you are testing or hunting for a bug.',
      { code: py`
print("Line one")
# print("Line two")
print("Line three")` },
    ]},
    { h: 'Docstrings and multi-line notes', items: [
      'For longer notes, use a string in triple quotes. Python has no true multi-line comment: a string that isn\'t stored or printed is simply read and thrown away, so it behaves like one.',
      'When a triple-quoted string is the first line of a file or a function, it becomes that thing\'s **docstring**: its built-in documentation.',
      { code: py`
def greet():
    """Print a friendly greeting."""
    print("Hello!")

greet()
print(greet.__doc__)` },
      { title: 'Good to know', note: 'You\'ll meet `def` and functions later. For now, notice that the docstring is kept and can be read back, while `#` comments disappear completely.' },
    ]},
    { h: 'Why bother?', items: [
      'Comments help you, and anyone else, understand the code months later. Good comments explain **why** something is done; the code already shows **what** it does.',
      { code: py`
price = 100
# Weak: repeats what the code says
price = price * 0.9  # multiply price by 0.9
# Better: explains the reason
price = price * 0.9  # members get 10% off
print(price)` },
    ]},
  ],
  terms: [
    ['Comment', 'Text after `#` that Python ignores. Written for people reading the code.'],
    ['Inline comment', 'A comment on the same line as code, after it.'],
    ['Commenting out', 'Adding `#` in front of code to stop it running without deleting it.'],
    ['Docstring', 'A triple-quoted string at the start of a file, function or class that documents it.'],
    ['Multi-line string', 'A string in triple quotes (`"""` or `\'\'\'`) that can span several lines.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`
# print("Hi")
print("Bye")`, o: ['Bye', 'Hi', 'Hi\nBye', 'Nothing'], a: 0 },
    { q: 'Which symbol starts a single-line comment in Python?', o: ['#', '//', '--', '/*'], a: 0, why: 'In Python `//` is floor division. `//` and `/* */` comments belong to C-style languages.' },
    { q: 'What does this print?', code: py`print("Python")  # the best language`, o: ['Python', 'Python  # the best language', 'Nothing', 'An error'], a: 0 },
    { q: 'What is a docstring?', o: ['A triple-quoted string at the start of a file or function that documents it', 'Any comment that starts with #', 'A string with escape sequences in it', 'A variable that stores text'], a: 0 },
  ],
  tasks: [
    { t: 'Switch off the middle line so the program prints only the first and last lines.', start: py`
print("Keep me")
print("Remove me")
print("Keep me too")`, expect: py`
Keep me
Keep me too`, hint: 'Put a # at the start of line 2.', sol: py`
print("Keep me")
# print("Remove me")
print("Keep me too")` },
  ],
},

/* ------------------------------------------------------------------ 03 */
{
  n: '03', slug: 'print', title: 'The print() function', group: 'Getting started',
  short: 'Showing output, printing several values, and the sep and end arguments.',
  lede: 'print() shows values on the screen. Two arguments, sep and end, control what goes between and after them.',
  sections: [
    { h: 'Printing text, numbers and sums', items: [
      '`print()` is a **function**: a named action you call with round brackets. Whatever you put inside the brackets is an **argument**, and print shows it.',
      { code: py`
print("Hello World!")
print(42)
print(2 + 3)
print(76 * 4 + 5 - 2)` },
      'Text needs quotes. Numbers and sums don\'t: Python works out `2 + 3` first and prints the result.',
    ]},
    { h: 'Printing several values', items: [
      'Separate values with commas. By default print puts one space between them.',
      { code: py`print("Laptop", "PowerBank", "Mic", "Phone")` },
    ]},
    { h: 'The sep argument', items: [
      '`sep` sets what goes **between** the values. Its default is a single space.',
      { code: py`
print("Laptop", "PowerBank", "Mic", sep=".")
print("Laptop", "PowerBank", "Mic", sep=" | ")
print("Laptop", "PowerBank", "Mic", sep="\n")` },
    ]},
    { h: 'The end argument', items: [
      '`end` sets what goes **after** the last value. Its default is `"\\n"`, a new line, which is why each print normally starts on a new line. Change it to stay on the same line.',
      { code: py`
print("Hi", end="")
print("Python is awesome")
print("2+3", end="=")
print(2 + 3)` },
      { table: { head: ['Argument', 'Default', 'Controls'], rows: [
        ['`sep`', '`" "` (a space)', 'Text placed between values'],
        ['`end`', '`"\\n"` (a new line)', 'Text placed after the last value'],
      ]}},
    ]},
    { h: 'Using sep and end together', items: [
      { code: py`
print("Hi", "Hi", sep="...", end="...")
print("Hi")` },
      'This prints `Hi...Hi...Hi`. `sep` joins the first two, `end` adds dots after them, and the next print carries on from the same line.',
    ]},
  ],
  terms: [
    ['Function', 'A named, reusable action. You call it with round brackets, like `print()`.'],
    ['Argument', 'A value you pass into a function inside its brackets.'],
    ['Keyword argument', 'An argument passed by name, such as `sep="-"` or `end=""`.'],
    ['sep', 'The text print places between values. Default: one space.'],
    ['end', 'The text print places after the last value. Default: a new line.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`print("a", "b", "c", sep="-")`, o: ['a-b-c', 'a b c', 'abc', 'a-b-c-'], a: 0 },
    { q: 'What does this print?', code: py`
print("Hi", end="")
print("There")`, o: ['HiThere', 'Hi There', 'Hi\nThere', 'An error'], a: 0 },
    { q: 'What does this print?', code: py`
print("2+3")
print(2+3)`, o: ['2+3\n5', '5\n5', '2+3\n2+3', '5\n2+3'], a: 0, why: 'Inside quotes, `2+3` is just text. Without quotes, Python calculates it.' },
    { q: 'What does this print?', code: py`
print("2+3", end="=")
print(2+3)`, o: ['2+3=5', '2+3 = 5', '2+3=\n5', '5=5'], a: 0 },
    { q: 'What is the default value of sep?', o: ['A single space " "', 'An empty string ""', 'A new line "\\n"', 'A comma ","'], a: 0 },
  ],
  tasks: [
    { t: 'Print the three items separated by ` | `, using one print call.', start: py`print("Laptop", "Phone", "Mic")`, expect: 'Laptop | Phone | Mic', sol: py`print("Laptop", "Phone", "Mic", sep=" | ")` },
    { t: 'Make these two prints appear on one line as `Loading...Done`.', start: py`
print("Loading...")
print("Done")`, expect: 'Loading...Done', sol: py`
print("Loading...", end="")
print("Done")` },
  ],
},

/* ------------------------------------------------------------------ 04 */
{
  n: '04', slug: 'escape-sequences', title: 'Escape sequences', group: 'Getting started',
  short: 'New lines, tabs, quotes and backslashes inside strings.',
  lede: 'A backslash inside a string starts an escape sequence: two characters that stand for one special one, such as a new line or a quote mark.',
  sections: [
    { h: 'What is an escape sequence?', items: [
      'An **escape sequence** is a backslash `\\` followed by a character. Together they stand for something that is awkward to type inside a string.',
      { sheet: 'Escape sequences', table: { head: ['Sequence', 'Means', 'Example', 'Prints'], rows: [
        ['`\\n`', 'New line', '`"A\\nB"`', 'A, then B on the next line'],
        ['`\\t`', 'Tab', '`"A\\tB"`', 'A, a tab gap, then B'],
        ['`\\\'`', 'Single quote', '`\'Siva\\\'s\'`', 'Siva\'s'],
        ['`\\"`', 'Double quote', '`"Say \\"hi\\""`', 'Say "hi"'],
        ['`\\\\`', 'Backslash', '`"C:\\\\Users"`', 'C:\\Users'],
      ]}},
      { code: py`
print("Escape\nSequences")
print("Escape\tSequences")` },
    ]},
    { h: 'Quotes inside strings', items: [
      'A string can start with `\'` or `"`, and it ends at the next matching quote. So `\'This is Siva\'s phone\'` breaks: the string ends after `Siva`.',
      'There are two fixes: use the other kind of quote on the outside, or escape the quote inside.',
      { code: py`
print("This is Siva's phone.")
print('This is Siva\'s phone.')
print('He said, "This is my phone"')
print("He said, \"This is my phone\"")` },
    ]},
    { h: 'Printing a backslash', items: [
      'Because `\\` starts an escape sequence, write two of them to print one.',
      { code: py`
print("This is a backslash: \\")
print("C:\\new_folder")
print("C:\new_folder")   # \n turned into a new line!` },
      { title: 'Good to know', note: 'Put `r` in front of a string to make it **raw**: backslashes are then kept exactly as typed, so `r"C:\\new_folder"` prints `C:\\new_folder`. Raw strings are common for Windows paths.' },
    ]},
    { h: 'Putting it together', items: [
      { code: py`print("It's Hero Time!\n\t\t\t- Ben 10")`, label: 'From your quiz' },
    ]},
  ],
  terms: [
    ['Escape sequence', 'A backslash plus a character, standing for one special character inside a string.'],
    ['Backslash', 'The `\\` character. Inside a string it starts an escape sequence.'],
    ['\\n', 'New line: the text after it starts on the next line.'],
    ['\\t', 'Tab: a wide horizontal gap.'],
    ['Raw string', 'A string with `r` in front, such as `r"C:\\temp"`, where backslashes are kept as typed.'],
  ],
  quiz: [
    { q: 'Which line prints It\'s mine without an error?', o: ['print("It\'s mine")', 'print(\'It\'s mine\')', 'print(It\'s mine)', 'print(\'It"s mine\')'], a: 0 },
    { q: 'What does this print?', code: py`print("One\nTwo")`, o: ['One\nTwo', 'One\\nTwo', 'OneTwo', 'One Two'], a: 0 },
    { q: 'How many backslashes does this print?', code: py`print("\\\\")`, o: ['2', '1', '4', 'An error'], a: 0, why: 'Each `\\\\` pair prints one backslash, and there are two pairs.' },
    { q: 'Which escape sequence adds a tab?', o: ['\\t', '\\n', '\\\\', '\\tab'], a: 0 },
  ],
  tasks: [
    { t: 'Print `He said, "Python is fun"` with the double quotes, using double quotes on the outside of the string too.', start: 'print()', expect: 'He said, "Python is fun"', sol: py`print("He said, \"Python is fun\"")` },
    { t: 'With a single print call, print `Name: Siva` and `Age: 20` on two lines.', start: 'print()', expect: py`
Name: Siva
Age: 20`, sol: py`print("Name: Siva\nAge: 20")` },
  ],
},

/* ------------------------------------------------------------------ 05 */
{
  n: '05', slug: 'data-types', title: 'Data types', group: 'Data and variables',
  short: 'str, int, float and bool, and how to check a value\'s type.',
  lede: 'Every value in Python has a type that says what kind of data it is. The four simple types are str, int, float and bool.',
  sections: [
    { h: 'What is a data type?', items: [
      'A **data type** says what kind of value something is and what you can do with it. Think of a bank passbook: the name is text, the age is a whole number, and the balance has decimals.',
      { sheet: 'Data types', table: { head: ['Type', 'In Python', 'Example', 'Used for'], rows: [
        ['String', '`str`', '`"Siva"`', 'Text: anything inside quotes'],
        ['Integer', '`int`', '`20`', 'Whole numbers, positive or negative'],
        ['Float', '`float`', '`500.0`', 'Numbers with a decimal point'],
        ['Boolean', '`bool`', '`True`, `False`', 'Yes-or-no values'],
      ]}},
      'These four are the **simple** types. Python also has **collection** types that hold many values: `list`, `tuple`, `dict` and `set`. You\'ll meet `list` in the membership lesson.',
    ]},
    { h: 'Strings', items: [
      'Anything inside single or double quotes is a string, even digits: `"20"` is text, not a number.',
      { code: py`
name = "Siva"
age_text = "20"
print(name)
print(age_text)` },
      { title: 'Compared with other languages', note: 'C and Java have a separate `char` type for a single letter. Python doesn\'t: `"a"` and `"apple"` are both `str`.' },
    ]},
    { h: 'Numbers: int and float', items: [
      'Whole numbers are `int`. A number with a decimal point is a `float`, even when the decimal part is zero.',
      { code: py`
age = 20
balance = 500.0
print(age)
print(balance)` },
    ]},
    { h: 'Booleans', items: [
      'A boolean is either `True` or `False`, with a capital first letter. Comparisons produce booleans, and you\'ll use them constantly later.',
      { code: py`
has_credit_card = False
print(has_credit_card)
print(10 > 3)` },
    ]},
    { h: 'Checking a type with type()', items: [
      '`type()` tells you the type of any value or variable.',
      { code: py`
name = "Ramu"
output = 50
rating = 4.5
has_credit_card = True

print(type(name))
print(type(output))
print(type(rating))
print(type(has_credit_card))` },
    ]},
  ],
  terms: [
    ['Data type', 'The kind of a value, which decides what you can do with it.'],
    ['String (str)', 'Text inside single or double quotes.'],
    ['Integer (int)', 'A whole number, such as `20` or `-3`.'],
    ['Float', 'A number with a decimal point, such as `4.5` or `500.0`.'],
    ['Boolean (bool)', 'One of two values: `True` or `False`.'],
    ['type()', 'A built-in function that returns the type of a value.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`print(type(4.5))`, o: ["<class 'float'>", "<class 'int'>", "<class 'decimal'>", '4.5'], a: 0 },
    { q: 'What does this print?', code: py`print(type("20"))`, o: ["<class 'str'>", "<class 'int'>", "<class 'float'>", '20'], a: 0, why: 'The quotes make it a string, whatever is inside them.' },
    { q: 'Which is a valid boolean value?', o: ['True', 'true', 'TRUE', '"True"'], a: 0, why: 'Booleans start with a capital letter. `"True"` in quotes is a string.' },
    { q: 'Which type fits a 4.5-star rating?', o: ['float', 'int', 'str', 'bool'], a: 0 },
    { q: 'Why does yield = 50 fail?', o: ['yield is a keyword reserved by Python', 'Numbers can\'t be stored in variables', 'Variable names must be capitalised', '50 is too large'], a: 0 },
  ],
  tasks: [
    { t: 'Give each variable a value so the four lines print `str`, `int`, `float` and `bool` types, in that order.', start: py`
name =
age =
rating =
available =

print(type(name))
print(type(age))
print(type(rating))
print(type(available))`, expect: py`
<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>`, sol: py`
name = "Ramu"
age = 45
rating = 4.5
available = True

print(type(name))
print(type(age))
print(type(rating))
print(type(available))` },
  ],
},

/* ------------------------------------------------------------------ 06 */
{
  n: '06', slug: 'variables-and-keywords', title: 'Variables and keywords', group: 'Data and variables',
  short: 'Creating variables, naming rules, case sensitivity and reserved words.',
  lede: 'A variable is a name that points to a value. Names follow a few rules, and Python\'s keywords are off limits.',
  sections: [
    { h: 'Creating a variable', items: [
      'You create a **variable** with `=`, the **assignment operator**. The name goes on the left and the value on the right.',
      { code: py`
name = "siva"
age = 25
available_for_work = True
rating = 4.8
print(name, age, available_for_work, rating)` },
      { title: 'Compared with other languages', note: 'In C you declare the type first: `int age;` then `age = 25;`. Python works the type out from the value, so `age = 25` is enough.' },
    ]},
    { h: 'Multiple assignment', items: [
      'Assign several variables in one line by lining up names and values, separated by commas.',
      { code: py`
name, age = "Somu", 26
name1, age1, available1, rating1 = "Bala", 46, False, 4.5
print(name, age)
print(name1, age1, available1, rating1)` },
    ]},
    { h: 'Naming rules', items: [
      { table: { head: ['Name', 'Allowed?', 'Why'], rows: [
        ['`age`', 'Yes', 'Letters only'],
        ['`has_credit_card`', 'Yes', 'Underscores join words'],
        ['`_`', 'Yes', 'A lone underscore is a valid name'],
        ['`user2`', 'Yes', 'Digits are fine after the first character'],
        ['`2user`', 'No', 'A name can\'t start with a digit'],
        ['`has credit card`', 'No', 'No spaces allowed'],
        ['`my-name`', 'No', '`-` means minus'],
        ['`yield`', 'No', 'It\'s a keyword'],
      ]}},
      'By convention, Python names use lower case with underscores between words. This is called **snake_case**: `has_credit_card`, not `hasCreditCard`.',
    ]},
    { h: 'Names are case-sensitive', items: [
      '`name` and `Name` are two different variables.',
      { code: py`
name = "ramu"
Name = "Somu"
print("name :", name)
print("Name :", Name)` },
    ]},
    { h: 'Keywords', items: [
      '**Keywords** are words reserved for Python\'s own grammar, such as `if`, `for`, `True` and `yield`. You can\'t use them as variable names. Print the full list:',
      { code: py`
import keyword
print(keyword.kwlist)
print(len(keyword.kwlist), "keywords")` },
    ]},
  ],
  terms: [
    ['Variable', 'A name that points to a value stored in memory.'],
    ['Assignment operator', '`=`, which stores the value on its right in the name on its left.'],
    ['Identifier', 'Any name you give to a variable, function or class.'],
    ['Multiple assignment', 'Assigning several names in one line: `a, b = 1, 2`.'],
    ['Keyword', 'A reserved word with a special meaning in Python, which can\'t be used as a name.'],
    ['Case-sensitive', 'Upper and lower case count as different: `name` is not `Name`.'],
    ['snake_case', 'The Python naming style: lower-case words joined by underscores.'],
  ],
  quiz: [
    { q: 'Which is a valid variable name?', o: ['my_name', '2name', 'my-name', 'my name'], a: 0 },
    { q: 'What does this print?', code: py`
name = "ramu"
Name = "Somu"
print(name)`, o: ['ramu', 'Somu', 'ramu Somu', 'An error'], a: 0 },
    { q: 'What does this print?', code: py`
x, y = 3, 7
print(y)`, o: ['7', '3', '3 7', '(3, 7)'], a: 0 },
    { q: 'Which of these is a keyword?', o: ['yield', 'print', 'name', 'output'], a: 0, why: '`print` is a built-in function, not a keyword. You could overwrite it, but you shouldn\'t.' },
  ],
  tasks: [
    { t: 'Assign all four variables in a single line so the program prints `Bala 46 False 4.5`.', start: py`
# One line here

print(name, age, available, rating)`, expect: 'Bala 46 False 4.5', sol: py`
name, age, available, rating = "Bala", 46, False, 4.5

print(name, age, available, rating)` },
  ],
},

/* ------------------------------------------------------------------ 07 */
{
  n: '07', slug: 'dynamic-typing', title: 'Dynamic typing', group: 'Data and variables',
  short: 'Why one variable can hold different types, and how Python still keeps types strict.',
  lede: 'In Python the value has a type, not the variable. The same name can hold a string now and a number later.',
  sections: [
    { h: 'A variable can change type', items: [
      'Reassigning a variable to a value of another type is allowed. Python simply follows the new value.',
      { code: py`
name = "siva"
print(name, type(name))

name = 1989
print(name, type(name))` },
    ]},
    { h: 'Static vs dynamic typing', items: [
      { table: { head: ['', 'Static typing', 'Dynamic typing'], rows: [
        ['Languages', 'C, C++, Java', 'Python, JavaScript'],
        ['You write', '`int age = 25;`', '`age = 25`'],
        ['A variable\'s type', 'Fixed when it is declared', 'Follows whatever value it holds'],
        ['Type mistakes found', 'Before the program runs', 'When that line runs'],
      ]}},
    ]},
    { h: 'Changing type on purpose', items: [
      'A bank balance might start as a whole number and become a decimal once interest is added.',
      { code: py`
name, balance = "Siva", 500
print(type(balance))

balance = 500.0
print(type(balance))` },
    ]},
    { h: 'Dynamic, but still strict', items: [
      'Python won\'t mix types silently. Adding text to a number is an error, so convert one side first with `str()`, `int()` or `float()`.',
      { code: py`
age = 20
print("Age: " + str(age))
print(int("5") + 5)
print("Age: " + age)   # TypeError` },
    ]},
  ],
  terms: [
    ['Dynamic typing', 'A variable\'s type is decided by its current value and can change when you reassign it.'],
    ['Static typing', 'A variable\'s type is declared up front and can\'t change, as in C or Java.'],
    ['Type conversion', 'Turning a value into another type with `str()`, `int()`, `float()` or `bool()`. Also called casting.'],
    ['TypeError', 'The error Python raises when an operation gets a value of the wrong type.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`
x = 10
x = "ten"
print(type(x))`, o: ["<class 'str'>", "<class 'int'>", 'An error', 'ten'], a: 0 },
    { q: 'Which of these languages is statically typed?', o: ['C', 'Python', 'Both', 'Neither'], a: 0 },
    { q: 'What does this print?', code: py`print(int("5") + 5)`, o: ['10', '55', 'An error', '5 5'], a: 0 },
    { q: 'What happens here?', code: py`print("Age: " + 20)`, o: ['A TypeError', 'Age: 20', 'Age:20', 'Nothing is printed'], a: 0 },
  ],
  tasks: [
    { t: 'Make `value` an `int` and print its type, then reassign it to a string and print its type again.', start: py`
value =
print(type(value))

value =
print(type(value))`, expect: py`
<class 'int'>
<class 'str'>`, sol: py`
value = 42
print(type(value))

value = "forty-two"
print(type(value))` },
  ],
},

/* ------------------------------------------------------------------ 08 */
{
  n: '08', slug: 'indexing-and-mutability', title: 'Indexing and mutability', group: 'Data and variables',
  short: 'Reading characters by position, and which types can be changed in place.',
  lede: 'Each character in a string has a numbered position, counted from 0. Strings can be read that way, but never changed in place.',
  sections: [
    { h: 'Indexing a string', items: [
      'A string is a sequence of characters, and each one has a position called its **index**. Python counts from **0**, so the first character is at index 0. Use square brackets to read one.',
      { table: { head: ['Character', 'P', 'y', 't', 'h', 'o', 'n'], rows: [
        ['Index', '0', '1', '2', '3', '4', '5'],
        ['Negative index', '-6', '-5', '-4', '-3', '-2', '-1'],
      ]}},
      { code: py`
word = "Python"
print(word[0])
print(word[1])
print(len(word))
print(word[len(word) - 1])` },
      '`len()` gives the number of characters. Because counting starts at 0, the last index is always one less than the length.',
    ]},
    { h: 'Negative indexes', items: [
      'Counting from the end is so common that Python has a shortcut: `-1` is the last character, `-2` the one before it.',
      { code: py`
word = "Python"
print(word[-1])
print(word[-2])` },
    ]},
    { h: 'Out of range, and numbers', items: [
      'Asking for an index that doesn\'t exist raises an `IndexError`. Numbers aren\'t sequences at all, so `500[0]` is a `TypeError`.',
      { code: py`
word = "Python"
print(word[5])
print(word[6])   # IndexError: there is no index 6` },
    ]},
    { h: 'Mutability', items: [
      'A **mutable** value can be changed in place. An **immutable** one can\'t: you can only replace it with a new value. Strings are immutable.',
      { code: py`
word = "Python"
try:
    word[0] = "J"
except TypeError as error:
    print("Error:", error)

word = "J" + word[1:]   # build a new string instead
print(word)` },
      '`word[1:]` is a **slice**: everything from index 1 to the end. The last line doesn\'t change the old string. It makes a new one and points `word` at it.',
    ]},
    { h: 'Which types are mutable?', items: [
      { table: { head: ['Kind', 'Types', 'Change part of it?'], rows: [
        ['Immutable', '`int`, `float`, `bool`, `str`, `tuple`', 'No: reassign the variable instead'],
        ['Mutable', '`list`, `dict`, `set`', 'Yes'],
      ]}},
      { code: py`
balance = 500
balance = 510          # reassigning, not changing 500 itself
print(balance)

numbers = [1, 2, 3]
numbers[0] = 99        # lists are mutable
print(numbers)` },
    ]},
  ],
  terms: [
    ['Index', 'The position of an item in a sequence, written in square brackets: `word[0]`.'],
    ['Zero-based indexing', 'Counting positions from 0, so the first item is at index 0.'],
    ['Negative index', 'A position counted from the end: `-1` is the last item.'],
    ['len()', 'A built-in function that returns how many items a sequence has.'],
    ['IndexError', 'The error raised when you ask for a position that doesn\'t exist.'],
    ['Mutable', 'Can be changed in place after it is created, like a list.'],
    ['Immutable', 'Can\'t be changed after it is created, like a string or a number.'],
    ['Slice', 'Part of a sequence, such as `word[1:]` or `word[0:3]`.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`
name = "Python"
print(name[0])`, o: ['P', 'y', 'n', 'An error'], a: 0 },
    { q: 'What does this print?', code: py`
name = "Python"
print(name[-1])`, o: ['n', 'P', 'o', 'An error'], a: 0 },
    { q: 'What does this print?', code: py`print(len("Thoufic"))`, o: ['7', '6', '8', 'Thoufic'], a: 0 },
    { q: 'What happens here?', code: py`
name = "Python"
name[0] = "J"`, o: ['A TypeError, because strings are immutable', 'name becomes Jython', 'An IndexError', 'Nothing'], a: 0 },
    { q: 'Which of these types is mutable?', o: ['list', 'str', 'int', 'tuple'], a: 0 },
  ],
  tasks: [
    { t: 'Print the first letter of `word`, then its last letter, each on its own line. It should work for any word.', start: py`
word = "Guido"
`, expect: py`
G
o`, sol: py`
word = "Guido"
print(word[0])
print(word[-1])` },
  ],
},

/* ------------------------------------------------------------------ 09 */
{
  n: '09', slug: 'arithmetic-operators', title: 'Arithmetic operators', group: 'Operators',
  short: '+ - * / // % ** and the order Python works them out in.',
  lede: 'Python has seven arithmetic operators. Division always gives a float, // and % split a division into whole times and remainder, and ** raises to a power.',
  sections: [
    { h: 'The seven arithmetic operators', items: [
      'An **operator** is a symbol that does something to values. The values it works on are its **operands**: in `5 + 10`, `+` is the operator and `5` and `10` are the operands.',
      { sheet: 'Arithmetic', table: { head: ['Operator', 'Name', 'Example', 'Result'], rows: [
        ['`+`', 'Addition', '`5 + 10`', '`15`'],
        ['`-`', 'Subtraction', '`5 - 10`', '`-5`'],
        ['`*`', 'Multiplication', '`5 * 10`', '`50`'],
        ['`/`', 'Division', '`20 / 8`', '`2.5`'],
        ['`//`', 'Floor division', '`20 // 6`', '`3`'],
        ['`%`', 'Modulo (remainder)', '`20 % 6`', '`2`'],
        ['`**`', 'Exponent (power)', '`2 ** 3`', '`8`'],
      ]}},
      { code: py`
a = 5
b = 10
print("Addition:", a + b)
print("Subtraction:", a - b)
print("Multiplication:", a * b)
print("Division:", a / b)` },
    ]},
    { h: 'Division always gives a float', items: [
      '`/` returns a `float` even when the numbers divide exactly.',
      { code: py`
print(10 / 2)
print(type(10 / 2))
print(6 / 12)` },
    ]},
    { h: 'Floor division and modulo', items: [
      '`//` divides and drops the decimal part, rounding **down**. `%` gives the remainder. Together they answer "how many whole times, and what\'s left over?"',
      { code: py`
a = 20
b = 6
print(a // b)   # 6 fits into 20 three times
print(a % b)    # with 2 left over
print(17 % 2)   # a remainder of 1 means 17 is odd` },
      { title: 'Good to know', note: 'Floor division rounds towards minus infinity, not towards zero, so `-7 // 2` is `-4`, not `-3`.' },
    ]},
    { h: 'Exponent', items: [
      { code: py`
print(2 ** 2)
print(2 ** 10)
print(9 ** 0.5)   # a power of 0.5 is a square root` },
    ]},
    { h: 'Order of operations', items: [
      'Python follows the same order as maths (BODMAS or PEMDAS). From first to last:',
      { sheet: 'Operator order', table: { head: ['Order', 'Operators'], rows: [
        ['1st', '`( )` brackets'],
        ['2nd', '`**` exponent'],
        ['3rd', '`*` `/` `//` `%`'],
        ['4th', '`+` `-`'],
      ]}},
      'Operators on the same level run left to right, except `**`, which runs **right to left**: `2 ** 3 ** 2` means `2 ** 9`.',
      { code: py`
print(10 + 5 * 3)
print((10 + 5) * 3)
print(20 - 10 / 5 * 2)
print(2 ** 3 ** 2)` },
    ]},
  ],
  terms: [
    ['Operator', 'A symbol that performs an action on values, such as `+` or `**`.'],
    ['Operand', 'A value an operator works on.'],
    ['Floor division (//)', 'Division rounded down to a whole number.'],
    ['Modulo (%)', 'The remainder after division.'],
    ['Exponent (**)', 'Raises a number to a power: `2 ** 3` is 8.'],
    ['Operator precedence', 'The order in which Python works out operators in one expression.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`print(10 + 5 * 3)`, o: ['25', '45', '18', '30'], a: 0 },
    { q: 'What does this print?', code: py`print(20 - 10 / 5 * 2)`, o: ['16.0', '16', '2.0', '4.0'], a: 0, why: '`10 / 5` is `2.0`, times 2 is `4.0`, and `20 - 4.0` is `16.0`. The division made it a float.' },
    { q: 'What does this print?', code: py`print(2 ** 3 ** (2 % 10))`, o: ['512', '64', '8', '36'], a: 0, why: '`2 % 10` is 2, then `3 ** 2` is 9, then `2 ** 9` is 512.' },
    { q: 'What does this print?', code: py`print(17 % 5)`, o: ['2', '3', '3.4', '12'], a: 0 },
    { q: 'What does this print?', code: py`print(7 // 2)`, o: ['3', '3.5', '4', '1'], a: 0 },
  ],
  tasks: [
    { t: 'Print how many full boxes of 6 you can fill from 20 eggs, then how many eggs are left over.', start: py`
eggs = 20
box_size = 6
`, expect: py`
3
2`, sol: py`
eggs = 20
box_size = 6
print(eggs // box_size)
print(eggs % box_size)` },
    { t: 'Print the average of the three marks.', start: py`
mark1 = 4
mark2 = 8
mark3 = 9
`, expect: '7.0', hint: 'Use brackets: the adding has to happen before the dividing.', sol: py`
mark1 = 4
mark2 = 8
mark3 = 9
print((mark1 + mark2 + mark3) / 3)` },
  ],
},

/* ------------------------------------------------------------------ 10 */
{
  n: '10', slug: 'relational-operators', title: 'Relational operators', group: 'Operators',
  short: 'Comparing values with == != > < >= <=, including strings.',
  lede: 'Relational operators compare two values and always answer True or False. Strings are compared character by character.',
  sections: [
    { h: 'Comparing values', items: [
      '**Relational** (or comparison) operators compare two values and give back a boolean: `True` or `False`.',
      { sheet: 'Comparison', table: { head: ['Operator', 'Means', 'Example', 'Result'], rows: [
        ['`==`', 'Equal to', '`5 == 5`', '`True`'],
        ['`!=`', 'Not equal to', '`5 != 3`', '`True`'],
        ['`>`', 'Greater than', '`20 > 5`', '`True`'],
        ['`<`', 'Less than', '`20 < 5`', '`False`'],
        ['`>=`', 'Greater than or equal to', '`5 >= 5`', '`True`'],
        ['`<=`', 'Less than or equal to', '`3 <= 5`', '`True`'],
      ]}},
      { code: py`
a = 20
b = 5
print(a < b)
print(a <= b)
print(a > b)
print(a >= b)
print(a == b)
print(a != b)` },
    ]},
    { h: '= is not ==', items: [
      'One `=` **assigns** a value. Two, `==`, **compare** values. Mixing them up is one of the most common beginner bugs.',
      { code: py`
a = 20
b = 5
a = b          # assignment: a now holds 5
print(a == b)  # comparison: True` },
    ]},
    { h: 'Comparing strings', items: [
      'Strings are compared character by character, using each character\'s **Unicode code point**: a number you can see with `ord()`. Capital letters have smaller numbers than lower-case ones.',
      { code: py`
print(ord("T"), ord("t"))
print("Thoufic" == "thoufic")
print("Thoufic" > "thoufic")` },
      'Python stops at the first pair of characters that differ. In `"sivaz" > "sivz"` the first three letters match, then `a` (97) meets `z` (122). `a` is smaller, so the answer is `False`, and the rest is never checked. If one string runs out first, the shorter one is smaller.',
      { code: py`
print("sivaz" > "sivz")
print("sivzz" > "sivz")
print("thoufice" > "thoufic")` },
      { title: 'Good to know', note: '`5 == 5.0` is `True`: Python compares the numbers\' values, not their types.' },
    ]},
  ],
  terms: [
    ['Relational operator', 'An operator that compares two values and gives `True` or `False`.'],
    ['== vs =', '`==` compares two values; `=` assigns a value to a name.'],
    ['Unicode code point', 'The number Python uses for each character. `ord("A")` is 65.'],
    ['ord()', 'A built-in function that returns a character\'s code point.'],
    ['Lexicographic order', 'Dictionary-style ordering: compare the first characters, then the next, and so on.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`print("Thoufic" == "thoufic")`, o: ['False', 'True', 'An error', 'Thoufic'], a: 0, why: 'Comparison is case-sensitive: `T` and `t` are different characters.' },
    { q: 'What does this print?', code: py`print("sivaz" > "sivz")`, o: ['False', 'True'], a: 0, why: 'At index 3, `a` (97) is less than `z` (122).' },
    { q: 'What does this print?', code: py`print("sivzz" > "sivz")`, o: ['True', 'False'], a: 0, why: 'The first four characters match, so the longer string is the greater one.' },
    { q: 'What does this print?', code: py`print(ord("A"))`, o: ['65', '97', '1', 'A'], a: 0 },
    { q: 'What does this print?', code: py`print(5 != 5.0)`, o: ['False', 'True'], a: 0 },
  ],
  tasks: [
    { t: 'Print whether `age` is at least 18, then whether `"apple"` comes before `"banana"`.', start: py`
age = 18
`, expect: py`
True
True`, sol: py`
age = 18
print(age >= 18)
print("apple" < "banana")` },
  ],
},

/* ------------------------------------------------------------------ 11 */
{
  n: '11', slug: 'augmented-assignment-and-swapping', title: 'Augmented assignment and swapping', group: 'Operators',
  short: '+= and friends, and three ways to swap two variables.',
  lede: 'Augmented assignment operators like += do the maths and the assignment in one step. Swapping two variables takes a little care.',
  sections: [
    { h: 'Updating a variable', items: [
      'To change a variable based on its current value, Python works out the right-hand side first, then stores the result back in the name.',
      { code: py`
a = 5
a = a + 2
print(a)` },
    ]},
    { h: 'Augmented assignment operators', items: [
      'An **augmented assignment** operator combines an arithmetic operator with `=`. `a += 2` means exactly `a = a + 2`.',
      { sheet: 'Assignment', table: { head: ['Operator', 'Example', 'Same as'], rows: [
        ['`=`', '`a = 5`', 'Plain assignment'],
        ['`+=`', '`a += 2`', '`a = a + 2`'],
        ['`-=`', '`a -= 2`', '`a = a - 2`'],
        ['`*=`', '`a *= 2`', '`a = a * 2`'],
        ['`/=`', '`a /= 2`', '`a = a / 2`'],
        ['`//=`', '`a //= 2`', '`a = a // 2`'],
        ['`%=`', '`a %= 2`', '`a = a % 2`'],
        ['`**=`', '`a **= 2`', '`a = a ** 2`'],
      ]}},
      { code: py`
a = 5
a += 2
print(a)
a *= 3
print(a)
a /= 2
print(a)` },
      'A real example, adding 7% interest to a balance:',
      { code: py`
name, balance = "Thoufic", 500.0
interest = balance * (7 / 100)
balance += interest
print("Updated balance:", balance)` },
      { title: 'Compared with other languages', note: 'Python has no `++` or `--`. Write `count += 1` and `count -= 1` instead.' },
    ]},
    { h: 'Swapping two variables', items: [
      'Swapping needs care: `a = b` overwrites `a` before you\'ve saved its value. The classic fix is a temporary variable.',
      { code: py`
a = 5
b = 7
temp = a
a = b
b = temp
print("a:", a, "b:", b)` },
      'Python has a neater way. The right-hand side is packed into a pair first, then unpacked into the names on the left, so nothing is lost.',
      { code: py`
a = 5
b = 7
a, b = b, a
print("a:", a, "b:", b)` },
      'There\'s also an arithmetic trick, from your quiz. It only works with numbers.',
      { code: py`
a = 5
b = 10
a += b      # a = 15
b = a - b   # b = 5
a -= b      # a = 10
print(a, b)` },
    ]},
  ],
  terms: [
    ['Augmented assignment', 'An operator such as `+=` that updates a variable using its current value.'],
    ['Swap', 'Exchange the values of two variables.'],
    ['Temporary variable', 'A variable used briefly to hold a value, such as `temp` in a swap.'],
    ['Tuple unpacking', 'Assigning several values to several names at once: `a, b = b, a`.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`
a = 5
a += 2
a *= 3
print(a)`, o: ['21', '17', '15', '10'], a: 0 },
    { q: 'What does this print?', code: py`
x = 10
x /= 4
print(x)`, o: ['2.5', '2', '2.0', '40'], a: 0 },
    { q: 'What does this print?', code: py`
a, b = 5, 10
a, b = b, a
print(a, b)`, o: ['10 5', '5 10', '10 10', '5 5'], a: 0 },
    { q: 'What does this print?', code: py`
a = 5
b = 10
a += b
b = a - b
a -= b
print(a, b)`, o: ['10 5', '15 5', '5 10', '10 15'], a: 0 },
    { q: 'Which line adds 1 to count?', o: ['count += 1', 'count++', '++count', 'count =+ 1'], a: 0, why: '`count =+ 1` is valid code, but it sets count to +1 rather than adding 1.' },
  ],
  tasks: [
    { t: 'Swap `a` and `b` without a temporary variable, so the program prints `right left`.', start: py`
a = "left"
b = "right"

# swap here

print(a, b)`, expect: 'right left', sol: py`
a = "left"
b = "right"

a, b = b, a

print(a, b)` },
    { t: 'Use `+=` and `*=` to turn `score` from 10 into 30: add 5, then double it.', start: py`
score = 10

print(score)`, expect: '30', sol: py`
score = 10
score += 5
score *= 2
print(score)` },
  ],
},

/* ------------------------------------------------------------------ 12 */
{
  n: '12', slug: 'membership-operators', title: 'Membership operators', group: 'Operators',
  short: 'in and not in, with strings and a first look at lists.',
  lede: 'in and not in check whether a value appears inside a string, a list or another collection.',
  sections: [
    { h: 'Is it in there?', items: [
      '**Membership operators** check whether a value appears inside a collection. The answer is a boolean.',
      { sheet: 'Membership', table: { head: ['Operator', 'True when', 'Example', 'Result'], rows: [
        ['`in`', 'The value is found', '`"h" in "Thoufic"`', '`True`'],
        ['`not in`', 'The value is not found', '`9 not in [1, 2, 3]`', '`True`'],
      ]}},
    ]},
    { h: 'Lists, a first look', items: [
      'A **list** is an ordered collection of values inside square brackets, separated by commas. Other languages call something similar an array.',
      { code: py`
numbers = [1, 2, 3, 4, 5]
print(5 in numbers)
print(9 in numbers)
print(9 not in numbers)` },
    ]},
    { h: 'Membership in strings', items: [
      'With strings, `in` looks for a **substring**: one character, or several in a row. It\'s case-sensitive.',
      { code: py`
name = "Thoufic"
print("h" in name)
print("fic" in name)
print("T" in "python")
print("g" not in name)` },
    ]},
    { h: 'Types matter', items: [
      '`2` and `\'2\'` are different values, so a list holding the string `\'2\'` doesn\'t contain the number `2`. And a number isn\'t a collection at all, so `2 in 22` is a `TypeError`.',
      { code: py`
numbers = [1, 4, '2', 8, 5]
print(2 in numbers)
print('2' in numbers)
print(2 in 22)   # TypeError: an int is not iterable` },
    ]},
  ],
  terms: [
    ['Membership operator', '`in` or `not in`: checks whether a value is inside a collection.'],
    ['List', 'An ordered, changeable collection in square brackets: `[1, 2, 3]`.'],
    ['Substring', 'A run of characters inside a longer string, like `"fic"` in `"Thoufic"`.'],
    ['Iterable', 'Anything Python can step through item by item, such as a string or a list.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`
numbers = [1, 4, '2', 8, 5]
print(2 in numbers)`, o: ['False', 'True', 'An error'], a: 0, why: 'The list holds the string `\'2\'`, not the number `2`.' },
    { q: 'What does this print?', code: py`print("h" in "Thoufic")`, o: ['True', 'False'], a: 0 },
    { q: 'What does this print?', code: py`print("T" in "python")`, o: ['False', 'True'], a: 0 },
    { q: 'What does this print?', code: py`print(10 not in [1, 4, 8])`, o: ['True', 'False'], a: 0 },
    { q: 'What happens with 2 in 22?', o: ['A TypeError: an int is not iterable', 'True', 'False', '22'], a: 0 },
  ],
  tasks: [
    { t: 'On one line, print whether `"y"` is in `word` and whether `"z"` is not in it.', start: py`
word = "Python"
`, expect: 'True True', sol: py`
word = "Python"
print("y" in word, "z" not in word)` },
  ],
},

/* ------------------------------------------------------------------ 13 */
{
  n: '13', slug: 'logical-operators', title: 'Logical operators', group: 'Operators',
  short: 'and, or, not, truth tables and the order they run in.',
  lede: 'and, or and not combine True and False values, so you can test several conditions at once.',
  sections: [
    { h: 'Combining conditions', items: [
      '**Logical operators** combine booleans. Use them for questions like "is the number between 5 and 15?"',
      { sheet: 'Logical', table: { head: ['Operator', 'True when', 'Example', 'Result'], rows: [
        ['`and`', 'Both sides are True', '`5 > 3 and 2 > 1`', '`True`'],
        ['`or`', 'At least one side is True', '`5 > 3 or 2 > 9`', '`True`'],
        ['`not`', 'The value is False', '`not (5 > 3)`', '`False`'],
      ]}},
      { code: py`
a = 10
b = 10
print(a == 10 or b == 10)
print(a == 10 and b == 10)

b = 5
print(a == 10 or b == 10)
print(a == 10 and b == 10)

print(not True)` },
    ]},
    { h: 'Truth table', items: [
      { table: { head: ['A', 'B', 'A and B', 'A or B', 'not A'], rows: [
        ['True', 'True', 'True', 'True', 'False'],
        ['True', 'False', 'False', 'True', 'False'],
        ['False', 'True', 'False', 'True', 'True'],
        ['False', 'False', 'False', 'False', 'True'],
      ]}},
    ]},
    { h: 'Order: not, then and, then or', items: [
      '`not` runs first, then `and`, then `or`. Comparisons such as `>` and `==` are worked out before any of them. When in doubt, add brackets.',
      { code: py`
num = 10
print(num > 5 and num < 15)
print(num % 2 == 0 or num % 3 == 0)
print(not (num == 0))
print(True or False and False)` },
      'The last line means `True or (False and False)`, which is `True`.',
      { title: 'Good to know', note: 'Python stops as soon as it knows the answer. In `False and anything`, the right-hand side is never even looked at. This is called **short-circuit evaluation**.' },
    ]},
  ],
  terms: [
    ['Logical operator', '`and`, `or` or `not`: combines or flips boolean values.'],
    ['and', 'True only when both sides are True.'],
    ['or', 'True when at least one side is True.'],
    ['not', 'Flips True to False and False to True.'],
    ['Truth table', 'A table listing the result of an operator for every combination of inputs.'],
    ['Short-circuit evaluation', 'Stopping early once the result is already decided.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`
num = 10
print(num > 5 and num < 15)`, o: ['True', 'False'], a: 0 },
    { q: 'What does this print?', code: py`
num = 10
print(num % 2 == 0 or num % 3 == 0)`, o: ['True', 'False'], a: 0, why: 'The left side is True, so `or` is True straight away.' },
    { q: 'What does this print?', code: py`print(not (10 == 0))`, o: ['True', 'False'], a: 0 },
    { q: 'What does this print?', code: py`print(True or False and False)`, o: ['True', 'False'], a: 0, why: '`and` runs first: `False and False` is False. Then `True or False` is True.' },
    { q: 'When is A and B True?', o: ['Only when both are True', 'When either one is True', 'When both are False', 'Always'], a: 0 },
  ],
  tasks: [
    { t: 'A year is a leap year if it divides by 4 and not by 100, or if it divides by 400. Print whether `year` is a leap year using one expression.', start: py`
year = 2024
`, expect: 'True', sol: py`
year = 2024
print((year % 4 == 0 and year % 100 != 0) or year % 400 == 0)` },
  ],
},

/* ------------------------------------------------------------------ 14 */
{
  n: '14', slug: 'bitwise-operators', title: 'Bitwise operators', group: 'Operators',
  short: 'Binary numbers and the & | ^ ~ << >> operators.',
  lede: 'Bitwise operators work on the individual 0s and 1s of a number. First, a quick look at binary.',
  sections: [
    { h: 'Bits and binary', items: [
      'Computers store everything as **bits**: 0s and 1s. Binary is base 2, so each place is worth double the one to its right: 1, 2, 4, 8 and so on.',
      'To convert 10 to binary, divide by 2 again and again and note each remainder, then read the remainders from bottom to top.',
      { table: { head: ['Step', 'Division', 'Remainder'], rows: [
        ['1', '`10 ÷ 2 = 5`', '`0`'],
        ['2', '`5 ÷ 2 = 2`', '`1`'],
        ['3', '`2 ÷ 2 = 1`', '`0`'],
        ['4', '`1 ÷ 2 = 0`', '`1`'],
      ]}},
      'Reading upwards gives `1010`. Python does this for you with `bin()`. The `0b` at the start means "binary".',
      { code: py`
print(bin(10))
print(bin(12))
print(0b1010)          # a binary literal: just another way to write 10
print(int("1010", 2))  # and back again` },
    ]},
    { h: 'Bitwise operators', items: [
      '**Bitwise operators** line two numbers up in binary and work on each column of bits.',
      { sheet: 'Bitwise', table: { head: ['Operator', 'Name', 'Example', 'Result'], rows: [
        ['`&`', 'AND', '`2 & 3`', '`2`'],
        ['`|`', 'OR', '`2 | 3`', '`3`'],
        ['`^`', 'XOR', '`5 ^ 4`', '`1`'],
        ['`~`', 'NOT', '`~1`', '`-2`'],
        ['`<<`', 'Left shift', '`2 << 1`', '`4`'],
        ['`>>`', 'Right shift', '`2 >> 1`', '`1`'],
      ]}},
      'For `2 & 3`: 2 is `10` and 3 is `11`. AND keeps a 1 only where both columns have a 1, giving `10`, which is 2. OR keeps a 1 where either has one, giving `11`, which is 3.',
      { code: py`
n1 = 2   # 10
n2 = 3   # 11
print(n1 & n2)
print(n1 | n2)
print(n1 ^ n2)` },
    ]},
    { h: 'XOR', items: [
      'XOR, exclusive or, gives 1 when the two bits are **different** and 0 when they\'re the same.',
      { table: { head: ['A', 'B', 'A ^ B'], rows: [['1', '1', '0'], ['1', '0', '1'], ['0', '1', '1'], ['0', '0', '0']] }},
      { code: py`
print(bin(5), bin(4))
print(5 ^ 4)   # 101 ^ 100 = 001` },
      { title: 'Common mix-up', note: 'In Python `^` is XOR, not "to the power of". Use `**` for powers.' },
    ]},
    { h: 'NOT and shifts', items: [
      '`~x` flips every bit. Because of the way Python stores negative numbers, the result is always `-x - 1`, so `~1` is `-2`.',
      'Shifts slide the bits left or right. Each left shift doubles the number. Each right shift halves it and drops any remainder.',
      { code: py`
print(~1)
print(~5)
print(2 << 1)   # 10 becomes 100
print(2 << 3)
print(12 >> 2)  # 1100 becomes 11` },
    ]},
  ],
  terms: [
    ['Bit', 'A single binary digit: 0 or 1.'],
    ['Binary', 'Base 2: numbers written with only 0s and 1s.'],
    ['bin()', 'A built-in function that returns a number\'s binary form as a string starting with `0b`.'],
    ['Bitwise AND (&)', '1 where both bits are 1.'],
    ['Bitwise OR (|)', '1 where at least one bit is 1.'],
    ['XOR (^)', '1 where the bits are different.'],
    ['NOT (~)', 'Flips every bit; `~x` equals `-x - 1`.'],
    ['Shift (<< and >>)', 'Moves bits left (doubling) or right (halving).'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`print(2 & 3)`, o: ['2', '3', '1', '5'], a: 0 },
    { q: 'What does this print?', code: py`print(2 | 3)`, o: ['3', '2', '5', '1'], a: 0 },
    { q: 'What does this print?', code: py`print(5 ^ 4)`, o: ['1', '625', '9', '0'], a: 0, why: '`^` is XOR: 101 and 100 differ only in the last bit, giving 001.' },
    { q: 'What does this print?', code: py`print(~1)`, o: ['-2', '0', '-1', '1'], a: 0 },
    { q: 'What does this print?', code: py`print(bin(10))`, o: ['0b1010', '1010', '0b0101', '10'], a: 0 },
  ],
  tasks: [
    { t: 'Using shifts only, print 12 divided by 4, then 3 multiplied by 8.', start: '', expect: py`
3
24`, sol: py`
print(12 >> 2)
print(3 << 3)` },
  ],
},

/* ------------------------------------------------------------------ 15 */
{
  n: '15', slug: 'string-operations', title: 'String operations', group: 'Operators',
  short: 'Joining strings with +, repeating them with *, and f-strings.',
  lede: '+ joins strings end to end, * repeats them, and f-strings drop values straight into text.',
  sections: [
    { h: 'Joining strings with +', items: [
      '`+` between two strings **concatenates** them: it joins them end to end. It doesn\'t add a space, so include one yourself.',
      { sheet: 'Strings', table: { head: ['Operation', 'Operator', 'Example', 'Result'], rows: [
        ['Concatenation', '`+`', '`"Py" + "thon"`', '`"Python"`'],
        ['Replication', '`*`', '`"ab" * 3`', '`"ababab"`'],
        ['Membership', '`in`', '`"Py" in "Python"`', '`True`'],
        ['Length', '`len()`', '`len("Hi")`', '`2`'],
      ]}},
      { code: py`
str1 = "Hi Hi Hi"
str2 = "Welcome to my GitHub repo"
print(str1 + " " + str2)
print("Py" + "thon")` },
    ]},
    { h: 'Repeating strings with *', items: [
      '`*` between a string and a whole number **replicates** the string. Either order works.',
      { code: py`
print(5 * "Sorry ")
print("-" * 20)
print(3 * "ab")` },
    ]},
    { h: 'Mixing strings and numbers', items: [
      '`+` needs a string on both sides. Convert a number with `str()` first.',
      { code: py`
age = 20
print("Age: " + str(age))
print("Age: " + age)   # TypeError` },
    ]},
    { h: 'f-strings', items: [
      'An **f-string** puts values straight into text. Put `f` before the opening quote and write variables or expressions inside curly braces.',
      { code: py`
name = "Siva"
lessons = 15
print(f"{name} has finished {lessons} lessons.")
print(f"Half of that is {lessons / 2}")` },
    ]},
    { h: 'Putting it together', items: [
      { code: py`
stars = "*" * 20
print(stars, "Happy Holidays!", stars, sep="\n")`, label: 'From your quiz' },
    ]},
  ],
  terms: [
    ['Concatenation', 'Joining strings end to end with `+`.'],
    ['Replication', 'Repeating a string with `*` and a whole number.'],
    ['str()', 'Converts a value to a string, so it can be joined to other text.'],
    ['f-string', 'A string starting with `f` where `{expressions}` are replaced by their values.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`print("ab" * 3)`, o: ['ababab', 'ab3', 'ab ab ab', 'An error'], a: 0 },
    { q: 'What does this print?', code: py`print("Hi" + " " + "there")`, o: ['Hi there', 'Hithere', 'Hi + there', 'An error'], a: 0 },
    { q: 'What does this print?', code: py`print("5" + "5")`, o: ['55', '10', '5 5', 'An error'], a: 0, why: 'Both are strings, so `+` joins them.' },
    { q: 'What does this print?', code: py`print("5" * 2)`, o: ['55', '10', 'An error', '5 5'], a: 0 },
    { q: 'What happens here?', code: py`print("Total: " + 10)`, o: ['A TypeError', 'Total: 10', 'Total:10'], a: 0 },
  ],
  tasks: [
    { t: 'Print a banner: five stars, then `Happy Holidays!`, then five stars, each on its own line. Make the stars with `*`.', start: '', expect: py`
*****
Happy Holidays!
*****`, sol: py`
stars = "*" * 5
print(stars, "Happy Holidays!", stars, sep="\n")` },
    { t: 'Use an f-string to print `Siva is 20 years old.`', start: py`
name = "Siva"
age = 20
`, expect: 'Siva is 20 years old.', sol: py`
name = "Siva"
age = 20
print(f"{name} is {age} years old.")` },
  ],
},
/* ------------------------------------------------------------------ 16 */
{
  n: '16', slug: 'input-and-type-casting', title: 'Input and type casting', group: 'Working with input',
  short: 'Reading what the user types with input(), and turning it into numbers with int() and float().',
  lede: 'input() lets a program ask a question. Whatever the answer, it arrives as a string, so you convert it before doing maths.',
  sections: [
    { h: 'Reading input', items: [
      '`input()` pauses the program, shows the prompt you give it, and waits for the user to type something and press Enter. On this site a small box opens in the browser instead.',
      'Whatever the user types, `input()` **always returns a string**. Typing `12` gives you the text `"12"`, not the number 12.',
      { code: py`
num = input("Enter a number : ")
print(f"num : {num}")
print(f"data type of num : {type(num)}")` },
    ]},
    { h: 'Type casting', items: [
      '**Type casting** means converting a value from one data type to another. Wrap `input()` in `int()` for whole numbers or `float()` for decimals.',
      { sheet: 'Conversions', table: { head: ['Call', 'Result', 'Type'], rows: [
        ['`int("42")`', '`42`', 'int'],
        ['`float("3.5")`', '`3.5`', 'float'],
        ['`float("4")`', '`4.0`', 'float'],
        ['`int(7.9)`', '`7`', 'int (the decimal part is dropped, not rounded)'],
        ['`str(10)`', '`"10"`', 'str'],
        ['`int("3.5")`', 'ValueError', 'int() only reads whole-number text'],
      ]}},
      { code: py`
n = int(input("Enter a number : "))
print(f"Number after adding 5 : {n + 5}")

balance = float(input("Enter your bank balance : "))
print(f"balance : {balance}")` },
    ]},
    { h: 'Forgetting to convert', items: [
      'Without a conversion, maths on input works on text. `*` with a string and a number **replicates** the string, so typing `3` below prints `33333`, not 15.',
      { code: py`
num = input("Enter a number : ")
print(5 * num)`, label: 'From your quiz' },
      'Adding is worse: `num + 5` raises a `TypeError`, because Python won\'t join a string and a number.',
      { title: 'Good to know', note: 'Text that isn\'t a valid number, such as `"abc"`, makes `int()` and `float()` raise a **ValueError**. Later lessons cover catching errors like this.' },
    ]},
    { h: 'Where the prompt goes', items: [
      'Pass the question to `input()` so the answer is typed on the same line. A separate `print()` works too, but puts the answer on a new line and takes an extra line of code.',
      { code: py`
num = int(input("Enter the number : "))

print("Enter a number : ")
num = int(input())` },
    ]},
    { h: 'Putting it together', items: [
      { code: py`
mark1 = float(input("Enter the value of mark 1 : "))
mark2 = float(input("Enter the value of mark 2 : "))
mark3 = float(input("Enter the value of mark 3 : "))

average = (mark1 + mark2 + mark3) / 3
print(f"The Average of Three marks : {average}")`, label: 'Average of three marks' },
      { code: py`
a = int(input("Enter the numerical value of a : "))
b = int(input("Enter the numerical value of b : "))
c = int(input("Enter the numerical value of c : "))

print(f"a^3 + 2bc + c^2 = {a**3 + 2*b*c + c**2}")`, label: 'From your quiz' },
    ]},
  ],
  terms: [
    ['input()', 'Shows a prompt, waits for the user, and returns what they typed as a string.'],
    ['Type casting', 'Converting a value from one data type to another, such as text to a number.'],
    ['int()', 'Converts to a whole number. Drops any decimal part of a float.'],
    ['float()', 'Converts to a decimal number.'],
    ['ValueError', 'The error raised when text can\'t be converted, such as `int("abc")`.'],
  ],
  quiz: [
    { q: 'The user types 7. What is the type of the value input() returns?', o: ['str', 'int', 'float', 'It depends on what was typed'], a: 0, why: '`input()` always returns a string.' },
    { q: 'The user types 3. What does this print?', code: py`
num = input()
print(num * 2)`, o: ['33', '6', '3 3', 'An error'], a: 0, why: '`num` is the string `"3"`, so `*` repeats it.' },
    { q: 'What does this print?', code: py`print(int("12") + 3)`, o: ['15', '123', '12 3', 'An error'], a: 0 },
    { q: 'What does this print?', code: py`print(int(7.9))`, o: ['7', '8', '7.9', 'An error'], a: 0, why: '`int()` drops the decimal part. It doesn\'t round.' },
    { q: 'What does this print?', code: py`print(float("4"))`, o: ['4.0', '4', '"4.0"', 'An error'], a: 0 },
    { q: 'What happens here?', code: py`print(int("3.5"))`, o: ['A ValueError', '3', '3.5', '4'], a: 0, why: '`int()` only reads text that is a whole number. Use `int(float("3.5"))` to get 3.' },
  ],
  tasks: [
    { t: '`text` holds what a user typed. Convert it to a number and print it plus 5.', start: py`
text = "10"
`, expect: '15', sol: py`
text = "10"
print(int(text) + 5)` },
    { t: 'The three marks arrived from `input()` as strings. Print their average, rounded to 2 places with `round()`.', start: py`
m1 = "70"
m2 = "85"
m3 = "90"
`, expect: '81.67', sol: py`
m1 = "70"
m2 = "85"
m3 = "90"
average = (float(m1) + float(m2) + float(m3)) / 3
print(round(average, 2))` },
    { t: 'Print the value of a³ + 2bc + c² for the numbers below.', start: py`
a = 2
b = 3
c = 4
`, expect: '48', sol: py`
a = 2
b = 3
c = 4
print(a**3 + 2*b*c + c**2)` },
  ],
},

/* ------------------------------------------------------------------ 17 */
{
  n: '17', slug: 'digit-extraction', title: 'Digit extraction', group: 'Working with input',
  short: 'Pulling single digits out of a number, with % and // or with string indexing.',
  lede: 'Two ways to get one digit out of a number: arithmetic with % and //, or treating the number as text and indexing it.',
  sections: [
    { h: 'The unit digit', items: [
      'The **unit digit** is the last digit. `n % 10` gives the remainder after dividing by 10, which is exactly that digit.',
      { code: py`
num = 114
print(num % 10)` },
    ]},
    { h: 'The tens digit', items: [
      'For the **tens digit**, first drop the unit digit with floor division, `n // 10`, then take the last digit of what is left.',
      { sheet: 'Digits', table: { head: ['Digit', 'With maths', 'With a string', 'For 4827'], rows: [
        ['Units', '`n % 10`', '`s[-1]`', '7'],
        ['Tens', '`n // 10 % 10`', '`s[-2]`', '2'],
        ['Hundreds', '`n // 100 % 10`', '`s[-3]`', '8'],
      ]}},
      { code: py`
num = 4827
print(num // 10 % 10)

num %= 100       # 27
num /= 10        # 2.7
print(int(num))  # 2`, label: 'Your way, from the tenth-digit quiz' },
      'Your version works too. `//` just avoids the decimal step, so no `int()` is needed.',
    ]},
    { h: 'Using the number as a string', items: [
      'Leave the input as a string and index it. Negative indexes count from the end, so `[-1]` is the last character.',
      { code: py`
num = input("Enter a number : ")
print(f"Unit digit : {num[-1]}")
print(f"Unit digit : {num[len(num) - 1]}")
print(f"Tens digit : {num[-2]}")` },
    ]},
    { h: 'Watch out for', items: [
      'With a negative number, `%` gives an unexpected answer, because Python\'s remainder takes the sign of the divisor. Use `abs()` first.',
      { code: py`
print(-123 % 10)         # 7, not 3
print(abs(-123) % 10)    # 3` },
      'Indexing a string that is too short raises an `IndexError`: `"5"[-2]` has no second-to-last character.',
    ]},
  ],
  terms: [
    ['Unit digit', 'The last digit of a number: `n % 10`.'],
    ['Tens digit', 'The second digit from the right: `n // 10 % 10`.'],
    ['% (modulus)', 'The remainder after division.'],
    ['// (floor division)', 'Division that drops everything after the decimal point.'],
    ['abs()', 'The distance from zero, so `abs(-5)` is 5.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`print(4827 % 10)`, o: ['7', '482', '4', '2'], a: 0 },
    { q: 'What does this print?', code: py`print(4827 // 10 % 10)`, o: ['2', '7', '48', '482'], a: 0 },
    { q: 'What does this print?', code: py`print(4827 // 100 % 10)`, o: ['8', '48', '2', '4'], a: 0 },
    { q: 'What does this print?', code: py`print("4827"[-2])`, o: ['2', '8', '7', '27'], a: 0 },
    { q: 'What does this print?', code: py`print(-123 % 10)`, o: ['7', '3', '-3', 'An error'], a: 0, why: 'Python\'s `%` result takes the sign of the divisor, 10, so it is 7. Use `abs()` for the digit.' },
    { q: 'What happens here?', code: py`
num = "9"
print(num[-2])`, o: ['An IndexError', '9', '0', 'Nothing is printed'], a: 0 },
  ],
  tasks: [
    { t: 'Using `%` and `//`, print the unit digit and then the tens digit of `n`, each on its own line.', start: py`
n = 5306
`, expect: py`
6
0`, sol: py`
n = 5306
print(n % 10)
print(n // 10 % 10)` },
    { t: 'Using string indexing, print the hundreds digit of `s`.', start: py`
s = "5306"
`, expect: '3', sol: py`
s = "5306"
print(s[-3])` },
    { t: 'Print the tens digit of a negative number correctly.', start: py`
n = -472
`, expect: '7', sol: py`
n = -472
print(abs(n) // 10 % 10)` },
  ],
},

/* ------------------------------------------------------------------ 18 */
{
  n: '18', slug: 'conditional-statements', title: 'Conditional statements', group: 'Control flow',
  short: 'Running code only when a condition is true, with if, elif and else.',
  lede: 'A conditional statement checks a condition and decides which block of code runs.',
  sections: [
    { h: 'Kinds of statement', items: [
      'A **statement** is an instruction given to the computer.',
      { sheet: 'Statements', table: { head: ['Kind', 'What it is', 'Example'], rows: [
        ['Simple', 'Fits on a single line', '`x = 5`'],
        ['Compound', 'Holds a block of other statements', '`if`, `for`, `while`'],
        ['Empty', 'Does nothing', '`pass`'],
      ]}},
      'The order in which statements run is called the **control flow**. Normally that is top to bottom. Conditions and loops change it.',
    ]},
    { h: 'if', items: [
      'The indented block under `if` runs only when the condition is `True`. Otherwise Python skips it and carries on below.',
      { code: py`
if 5 == 5:
    print("5 is equal to 5.")

if 5 == 4:
    print("This line never runs.")

print("Done")` },
      'The colon and the indentation are required. Brackets around the condition, as in `if (5 == 5):`, are allowed but optional.',
    ]},
    { h: 'else', items: [
      '`else` gives the block to run when the condition is `False`. Exactly one of the two blocks runs.',
      { code: py`
x = 5
y = 10

if x > y:
    larger = x
else:
    larger = y

print(f"The larger number is {larger}.")`, label: 'From your quiz' },
    ]},
    { h: 'elif', items: [
      '`elif` is short for "else if". Python checks the conditions from the top and runs the **first** one that is true, then skips the rest.',
      { code: py`
n = -4

if n > 0:
    print("n is +ve")
elif n < 0:
    print("n is -ve")
else:
    print("n is zero.")

print("Done!")   # outside the if, so it always runs` },
    ]},
    { h: 'elif or a second if?', items: [
      'Separate `if` statements are checked independently, so more than one can run. That is easy to get wrong. With `b = 5`, this code contradicts itself:',
      { code: py`
a = 5
b = 5

if a == b:
    print("a is equal to b.")
if b == 6:
    print("b is equal to 6.")
else:
    print("a is not equal to b.")` },
      'The `else` belongs only to the second `if`. Change that `if` to `elif` and run it again: now a single chain picks one answer.',
      { title: 'Common mix-up', note: '`=` stores a value and `==` compares two values. Writing `if a = 5:` is a **SyntaxError**.' },
    ]},
  ],
  terms: [
    ['Condition', 'An expression that is either `True` or `False`.'],
    ['if', 'Runs its block when the condition is true.'],
    ['elif', 'Another condition, checked only if the ones above it were false.'],
    ['else', 'Runs when none of the conditions above it were true.'],
    ['Control flow', 'The order in which a program\'s statements run.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`
a = 5
if a > 1:
    print("A")
if a == 5:
    print("B")`, o: ['A, then B', 'A only', 'B only', 'Nothing'], a: 0, why: 'These are two separate `if` statements, and both conditions are true.' },
    { q: 'What does this print?', code: py`
a = 5
if a > 1:
    print("A")
elif a == 5:
    print("B")`, o: ['A', 'B', 'A, then B', 'Nothing'], a: 0, why: 'The chain stops at the first true condition.' },
    { q: 'What does this print?', code: py`
n = 0
if n > 0:
    print("positive")
elif n < 0:
    print("negative")
else:
    print("zero")`, o: ['zero', 'positive', 'negative', 'An error'], a: 0 },
    { q: 'What happens here?', code: py`
if 5 > 3:
print("yes")`, o: ['An IndentationError', 'yes', 'True', 'Nothing is printed'], a: 0, why: 'The block under `if` must be indented.' },
    { q: 'How many `else` blocks can one `if` have?', o: ['At most one', 'Exactly one', 'As many as you like', 'One for each elif'], a: 0, why: '`else` is optional, and there can only be one. `elif` can repeat.' },
  ],
  tasks: [
    { t: 'Print `Even` if `n` is even, otherwise print `Odd`.', start: py`
n = 7
`, expect: 'Odd', sol: py`
n = 7
if n % 2 == 0:
    print("Even")
else:
    print("Odd")` },
    { t: 'Print the grade for `marks`: `A` for 90 or more, `B` for 75 or more, `C` for 50 or more, otherwise `Fail`.', start: py`
marks = 78
`, expect: 'B', hint: 'Check the highest grade first.', sol: py`
marks = 78
if marks >= 90:
    print("A")
elif marks >= 75:
    print("B")
elif marks >= 50:
    print("C")
else:
    print("Fail")` },
  ],
},

/* ------------------------------------------------------------------ 19 */
{
  n: '19', slug: 'nested-if-and-ternary', title: 'Nested if and the ternary operator', group: 'Control flow',
  short: 'An if inside another if, and choosing a value in a single line.',
  lede: 'Put one if inside another when a second question only matters after the first. Use the ternary operator for a short either-or choice.',
  sections: [
    { h: 'Nested if', items: [
      'A **nested if** is an `if` inside the block of another. The inner condition is checked only when the outer one lets Python reach it.',
      { code: py`
age = 18
eat_pizza = True
exercise = False

if age < 30:
    if eat_pizza:
        print("Unfit")
    else:
        print("Fit")
else:
    if exercise:
        print("Fit")
    else:
        print("Unfit")` },
      'Each level is indented four more spaces. Because `age` is below 30 here, `exercise` is never looked at.',
      { title: 'Good to know', note: '`eat_pizza` is already `True` or `False`, so `if eat_pizza:` does the same job as `if eat_pizza == True:`.' },
    ]},
    { h: 'The ternary operator', items: [
      'The **ternary operator** picks one of two values in a single line: `value_if_true if condition else value_if_false`.',
      { code: py`
age = 18
print("child" if age < 18 else "adult")

n = 7
print("Even" if n % 2 == 0 else "Odd")` },
      'It is an expression, so you can also store the result: `status = "child" if age < 18 else "adult"`.',
    ]},
    { h: 'Nesting the ternary', items: [
      'One ternary can sit inside another. It works, but it quickly gets hard to read.',
      { code: py`
age = 18
eat_pizza = True
exercise = False

print(("Unfit" if eat_pizza else "Fit") if age < 30 else ("Fit" if exercise else "Unfit"))` },
      'Use the ternary for one simple choice. For anything longer, a normal `if` is easier to follow.',
    ]},
    { h: 'Putting it together', items: [
      { code: py`
age = 25
income = 50000

if age < 18:
    message = "You are too young to work."
elif age <= 25:
    if income < 30000:
        message = "You are eligible for a student discount."
    else:
        message = "You are eligible for a regular discount."
else:
    message = "You are eligible for a regular discount."

print(message)`, label: 'From your quiz' },
      'The quiz wrote `elif age >= 18 and age <= 25`. The first half isn\'t needed: Python only gets to the `elif` when `age` is already 18 or more.',
    ]},
  ],
  terms: [
    ['Nested if', 'An `if` statement inside the block of another `if`.'],
    ['Ternary operator', 'Chooses between two values in one line: `a if condition else b`.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`print("child" if 18 < 18 else "adult")`, o: ['adult', 'child', 'True', 'False'], a: 0, why: '18 is not less than 18, so the value after `else` is used.' },
    { q: 'What does this print?', code: py`
age = 40
member = True
if age < 30:
    if member:
        print("A")
    else:
        print("B")
else:
    print("C")`, o: ['C', 'A', 'B', 'A, then C'], a: 0, why: 'The outer condition is false, so the inner `if` is never reached.' },
    { q: 'What does this print?', code: py`
x = 10 if 3 > 5 else 20
print(x)`, o: ['20', '10', 'False', 'An error'], a: 0 },
    { q: 'What happens here?', code: py`print("yes" if 5 > 3)`, o: ['A SyntaxError', 'yes', 'True', 'Nothing is printed'], a: 0, why: 'A ternary always needs its `else` part.' },
  ],
  tasks: [
    { t: 'Using the ternary operator, print the larger of `x` and `y`.', start: py`
x = 5
y = 10
`, expect: '10', sol: py`
x = 5
y = 10
print(x if x > y else y)` },
    { t: 'Use a nested `if`. If `age` is 18 or more, print `Can drive` when `has_licence` is true and `Needs a licence` when it isn\'t. If `age` is under 18, print `Too young`.', start: py`
age = 20
has_licence = False
`, expect: 'Needs a licence', sol: py`
age = 20
has_licence = False
if age >= 18:
    if has_licence:
        print("Can drive")
    else:
        print("Needs a licence")
else:
    print("Too young")` },
  ],
},

/* ------------------------------------------------------------------ 20 */
{
  n: '20', slug: 'for-loops', title: 'For loops', group: 'Control flow',
  short: 'Repeating code a known number of times with for and range().',
  lede: 'A for loop repeats a block once for each item. With range(), that means a set number of times.',
  sections: [
    { h: 'Why loops?', items: [
      'Without a loop, multiplying a number by 10 ten times takes ten copies of the same line. A loop says it once.',
      { code: py`
num = 5
for i in range(10):
    num = num * 10
print(num)` },
      'One run through the block is called an **iteration**.',
    ]},
    { h: 'for and range()', items: [
      '`range(5)` produces 0, 1, 2, 3, 4: five numbers, starting at 0. The loop variable, here `i`, takes each one in turn.',
      { code: py`
for i in range(5):
    print(i)` },
      'You don\'t need `i = 0` before the loop. `for` sets the variable itself.',
    ]},
    { h: 'Start, stop and step', items: [
      '`range()` takes up to three numbers. The **stop** value is never included.',
      { sheet: 'range()', table: { head: ['Call', 'Numbers', 'Meaning'], rows: [
        ['`range(5)`', '0 1 2 3 4', 'stop'],
        ['`range(2, 6)`', '2 3 4 5', 'start, stop'],
        ['`range(5, 11, 2)`', '5 7 9', 'start, stop, step'],
        ['`range(5, 0, -1)`', '5 4 3 2 1', 'a negative step counts down'],
        ['`range(5, 0)`', 'nothing', 'can\'t count up from 5 to 0'],
      ]}},
      { code: py`
for i in range(5, 11, 2):
    print(i, end=" ")`, label: 'From your quiz' },
    ]},
    { h: 'Counting down', items: [
      'Use a negative step to go backwards. The start must then be larger than the stop.',
      { code: py`
for i in range(100, 50, -5):
    print(i)` },
    ]},
    { h: 'Looping over other things', items: [
      '`for` works on anything made of items, such as a string or a list, not only on `range()`.',
      { code: py`
for letter in "Python":
    print(letter)` },
      { title: 'Good to know', note: '`for` and `while` are **entry-controlled** loops: they check before each round, so the block may run zero times. Some languages also have an exit-controlled `do-while` loop, which always runs at least once. Python doesn\'t.' },
    ]},
  ],
  terms: [
    ['Loop', 'Code that repeats a block of statements.'],
    ['Iteration', 'One run through the loop\'s block.'],
    ['range()', 'Produces a run of whole numbers from start up to, but not including, stop.'],
    ['Step', 'How much `range()` adds each time. It can be negative.'],
    ['Entry-controlled loop', 'A loop that checks whether to continue before each round.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`
for i in range(5, 11, 2):
    print(i, end=" ")`, o: ['5 7 9', '5 7 9 11', '7 9 11', '5 6 7 8 9 10'], a: 0, why: 'The next value would be 11, which is the stop value, so it is left out.' },
    { q: 'What is the last number printed?', code: py`
for i in range(4):
    print(i)`, o: ['3', '4', '0', '5'], a: 0 },
    { q: 'What does this print?', code: py`
for i in range(3, 0, -1):
    print(i, end=" ")`, o: ['3 2 1', '3 2 1 0', '2 1 0', 'Nothing'], a: 0 },
    { q: 'How many times does this print Hi?', code: py`
for i in range(10, 50, 10):
    print("Hi")`, o: ['4', '5', '40', '10'], a: 0, why: 'The values are 10, 20, 30 and 40.' },
    { q: 'What does this print?', code: py`
for i in range(5, 0):
    print(i)`, o: ['Nothing', '5 4 3 2 1', '0', 'An error'], a: 0, why: 'The step is 1 unless you change it, and 5 is already past 0.' },
  ],
  tasks: [
    { t: 'Print the even numbers from 2 to 10, one per line.', start: '', expect: py`
2
4
6
8
10`, sol: py`
for i in range(2, 11, 2):
    print(i)` },
    { t: 'Use a loop to add up the numbers from 1 to 100, then print the total.', start: py`
total = 0
`, expect: '5050', sol: py`
total = 0
for i in range(1, 101):
    total += i
print(total)` },
    { t: 'Print the 7 times table from `7 x 1 = 7` to `7 x 5 = 35`.', start: '', expect: py`
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35`, sol: py`
for i in range(1, 6):
    print(f"7 x {i} = {7 * i}")` },
  ],
},

/* ------------------------------------------------------------------ 21 */
{
  n: '21', slug: 'while-loops', title: 'While loops', group: 'Control flow',
  short: 'Repeating for as long as a condition stays true, and avoiding infinite loops.',
  lede: 'A while loop keeps going until its condition becomes false. It suits cases where you don\'t know the number of rounds in advance.',
  sections: [
    { h: 'The while loop', items: [
      'Python checks the condition, runs the block if it is true, then checks again. A counting loop needs three parts:',
      { sheet: 'Parts of a while loop', table: { head: ['Part', 'Example', 'If you forget it'], rows: [
        ['Set the loop variable', '`num = 0`', 'NameError'],
        ['Condition', '`while num < 5:`', 'SyntaxError'],
        ['Update the variable', '`num += 1`', 'The loop never ends'],
      ]}},
      { code: py`
num = 0
while num < 5:
    print(num)
    num += 1` },
    ]},
    { h: 'Counting down', items: [
      'Start high, use `>` in the condition, and subtract each time.',
      { code: py`
num = 5
while num > 0:
    print(num)
    num -= 1
print("Lift off!")` },
    ]},
    { h: 'for or while?', items: [
      { table: { head: ['Use', 'When', 'Example'], rows: [
        ['`for`', 'You know how many rounds there are', 'Print a name 10 times'],
        ['`while`', 'You only know when to stop', 'Halve a number until it reaches 1'],
      ]}},
      { code: py`
n = 100
steps = 0
while n > 1:
    n //= 2
    steps += 1
print(f"Reached 1 after {steps} steps")` },
    ]},
    { h: 'Infinite loops', items: [
      'If the condition never becomes false, the loop never ends. The usual cause is forgetting to update the variable. Run this one to see what happens, then remove the first `#` on the last line to fix it.',
      { code: py`
count = 0
while count < 10:
    print(count)
    # count += 1` },
      { title: 'Good to know', note: 'On your own computer, press **Ctrl + C** in the terminal to stop a runaway loop. On this site, Python stops it for you and tells you why.' },
    ]},
  ],
  terms: [
    ['while loop', 'Repeats its block for as long as its condition is true.'],
    ['Loop variable', 'The variable the condition depends on. It has to change inside the loop.'],
    ['Infinite loop', 'A loop whose condition never becomes false.'],
    ['Ctrl + C', 'Stops a running program in the terminal, raising a `KeyboardInterrupt`.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`
n = 3
while n > 0:
    print(n, end=" ")
    n -= 1`, o: ['3 2 1', '3 2 1 0', '2 1 0', 'It never stops'], a: 0 },
    { q: 'What does this print?', code: py`
n = 10
while n < 5:
    print(n)
    n += 1
print("Done")`, o: ['Done', '10, then Done', 'Nothing', 'It never stops'], a: 0, why: 'The condition is false at the start, so the block never runs.' },
    { q: 'What is missing from this loop?', code: py`
count = 0
while count < 10:
    print(count)`, o: ['A line that changes count', 'An else block', 'Brackets around the condition', 'Nothing, it stops at 10'], a: 0, why: '`count` stays 0, so the condition is always true.' },
    { q: 'What does this print?', code: py`
n = 1
while n < 20:
    n *= 2
print(n)`, o: ['32', '16', '20', '19'], a: 0, why: '16 is still below 20, so it doubles once more before the check fails.' },
  ],
  tasks: [
    { t: 'Using a `while` loop, print the numbers from 1 to 5, one per line.', start: '', expect: py`
1
2
3
4
5`, sol: py`
n = 1
while n <= 5:
    print(n)
    n += 1` },
    { t: 'Use a `while` loop to count the digits in `n`, then print the count.', start: py`
n = 48271
`, expect: '5', hint: 'Remove the last digit each time with `n //= 10`.', sol: py`
n = 48271
count = 0
while n > 0:
    n //= 10
    count += 1
print(count)` },
  ],
},

/* ------------------------------------------------------------------ 22 */
{
  n: '22', slug: 'pass-break-continue', title: 'Pass, break and continue', group: 'Control flow',
  short: 'Doing nothing, leaving a loop early, skipping a round, and else on a loop.',
  lede: 'pass fills an empty block, continue skips to the next round, and break leaves the loop completely.',
  sections: [
    { h: 'pass', items: [
      'Python doesn\'t allow an empty block. `pass` is a statement that does nothing, so it holds the place until you write the real code.',
      { code: py`
if 5 == 5:
    pass

for i in range(5):
    pass

print("No errors")` },
    ]},
    { h: 'continue', items: [
      '`continue` skips the rest of this round and goes straight to the next one.',
      { code: py`
for i in range(1, 11):
    if i == 5:
        continue
    print(i)` },
      'Every number is printed except 5.',
      { title: 'Watch out for', note: 'In a `while` loop, update the variable **before** `continue`. If `continue` skips the update, the loop never ends.' },
    ]},
    { h: 'break', items: [
      '`break` ends the loop at once. Python carries on with the first line after it.',
      { code: py`
while True:
    print("Inside the while loop.")
    break

print("This is the outside of the while loop.")` },
      'On its own, `while True:` runs forever, so it needs a `break` somewhere. It is also how you write a loop that runs at least once in Python, which has no `do-while`.',
      { sheet: 'pass, continue and break', table: { head: ['Statement', 'What it does'], rows: [
        ['`pass`', 'Nothing. Fills an empty block.'],
        ['`continue`', 'Skips to the next round of the loop.'],
        ['`break`', 'Leaves the loop.'],
      ]}},
    ]},
    { h: 'else on a loop', items: [
      'A loop can have an `else` block. It runs only if the loop finished **without** hitting `break`.',
      { code: py`
for i in range(5):
    print(i)
    if i == 3:
        break
else:
    print("Successfully completed.")` },
      'Here `break` runs at 3, so the message is skipped. Change `3` to `30` and it appears.',
      'It is handy for searches: `break` when you find the item, and use `else` for "not found".',
    ]},
  ],
  terms: [
    ['pass', 'A statement that does nothing.'],
    ['break', 'Ends the loop it is in.'],
    ['continue', 'Skips the rest of the current round.'],
    ['Jump statement', 'A statement that moves control elsewhere, such as `break` or `continue`.'],
    ['Loop else', 'A block that runs if the loop ended without `break`.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`
for i in range(1, 6):
    if i == 3:
        continue
    print(i, end=" ")`, o: ['1 2 4 5', '1 2', '1 2 3 4 5', '3'], a: 0 },
    { q: 'What does this print?', code: py`
for i in range(1, 6):
    if i == 3:
        break
    print(i, end=" ")`, o: ['1 2', '1 2 3', '1 2 4 5', '4 5'], a: 0 },
    { q: 'What does this print?', code: py`
for i in range(3):
    pass
else:
    print("Finished")`, o: ['Finished', 'Nothing', '0 1 2', 'An error'], a: 0, why: 'There was no `break`, so the `else` block runs.' },
    { q: 'What happens if you leave a block empty, without `pass`?', o: ['An IndentationError', 'Nothing, it is allowed', 'A NameError', 'An infinite loop'], a: 0 },
    { q: 'In a nested loop, which loop does `break` leave?', o: ['Only the innermost one it is in', 'All of them', 'The outermost one', 'The whole program'], a: 0 },
  ],
  tasks: [
    { t: 'Print the numbers from 1 to 10, skipping every multiple of 3.', start: '', expect: py`
1
2
4
5
7
8
10`, sol: py`
for i in range(1, 11):
    if i % 3 == 0:
        continue
    print(i)` },
    { t: 'Find the first number from 1 upwards that divides by both 4 and 6. Print it, then stop the loop with `break`.', start: py`
n = 1
while True:
    # add your check here
    n += 1
`, expect: '12', sol: py`
n = 1
while True:
    if n % 4 == 0 and n % 6 == 0:
        print(n)
        break
    n += 1` },
  ],
},

/* ------------------------------------------------------------------ 23 */
{
  n: '23', slug: 'nested-loops', title: 'Nested loops', group: 'Control flow',
  short: 'A loop inside a loop, used to print grids, triangles and other patterns.',
  lede: 'For every round of the outer loop, the inner loop runs from start to finish.',
  sections: [
    { h: 'A loop inside a loop', items: [
      'The outer loop moves slowly and the inner loop moves fast, like the hour and minute hands of a clock.',
      { code: py`
for i in range(1, 4):
    for j in range(1, 3):
        print(f"i = {i}, j = {j}")` },
      'The outer loop runs 3 times and the inner loop 2 times each, so the `print` runs 3 × 2 = 6 times.',
    ]},
    { h: 'Printing a square', items: [
      'In a pattern, the **outer loop is the rows** and the **inner loop is the columns**. `end=" "` keeps a row on one line, and the empty `print()` moves down to the next.',
      { code: py`
n = 4
for i in range(n):
    for j in range(n):
        print("*", end=" ")
    print()` },
    ]},
    { h: 'Printing a triangle', items: [
      'Make the inner loop depend on the row number and each row gets a different length.',
      { code: py`
n = 4
for i in range(1, n + 1):
    for j in range(i):
        print("*", end=" ")
    print()` },
      { title: 'Watch out for', note: 'With `range(n)`, the outer loop starts at 0, so the first row is empty and you get only `n - 1` rows of stars. Starting at 1 and stopping at `n + 1` gives exactly `n` rows.' },
    ]},
    { h: 'A number triangle', items: [
      'Print the inner loop variable instead of a star and each row counts up from 1.',
      { code: py`
n = 4
for j in range(1, n + 1):
    for i in range(1, j + 1):
        print(i, end=" ")
    print()`, label: 'From your code' },
    ]},
  ],
  terms: [
    ['Nested loop', 'A loop inside the block of another loop.'],
    ['Outer loop', 'Controls the rows. Each of its rounds runs the whole inner loop.'],
    ['Inner loop', 'Controls the columns within one row.'],
  ],
  quiz: [
    { q: 'How many stars does this print?', code: py`
for i in range(3):
    for j in range(4):
        print("*", end="")`, o: ['12', '7', '3', '4'], a: 0 },
    { q: 'What is the last row this prints?', code: py`
for i in range(1, 4):
    for j in range(1, i + 1):
        print(j, end=" ")
    print()`, o: ['1 2 3', '1 2 3 4', '3 3 3', '3'], a: 0 },
    { q: 'What does the empty `print()` do in these patterns?', o: ['Starts a new row', 'Prints a space', 'Ends the outer loop', 'Nothing'], a: 0, why: '`print()` with nothing inside prints only a line break.' },
    { q: 'What does this print first?', code: py`
for i in range(2):
    for j in range(2):
        print(i, j)`, o: ['0 0', '0 1', '1 0', '1 1'], a: 0 },
  ],
  tasks: [
    { t: 'Print this triangle using nested loops.', start: py`
n = 3
`, expect: py`
*
* *
* * *`, sol: py`
n = 3
for i in range(1, n + 1):
    for j in range(i):
        print("*", end=" ")
    print()` },
    { t: 'Print an upside-down triangle: 4 stars, then 3, 2 and 1.', start: '', expect: py`
* * * *
* * *
* *
*`, hint: 'Count the outer loop down with a step of -1.', sol: py`
for i in range(4, 0, -1):
    for j in range(i):
        print("*", end=" ")
    print()` },
  ],
},

/* ------------------------------------------------------------------ 24 */
{
  n: '24', slug: 'lists', title: 'Lists', group: 'Collections',
  short: 'Keeping many values in one variable, then adding, removing, finding and sorting them.',
  lede: 'A list holds a collection of values in order, inside square brackets. You can change it after you make it.',
  sections: [
    { h: 'Making a list', items: [
      'Write the values between square brackets, separated by commas. They can be of different types.',
      { code: py`
height_list = [162, 172, 180]
print(type(height_list))

list_example = ["Hi", 178, 180]
print(list_example)
print(f"First Element : {list_example[0]}")
print(f"Last Element : {list_example[-1]}")` },
      'Indexing works as it does for strings: the first item is `[0]` and the last is `[-1]`. `len()` gives the number of items.',
      { title: 'Good to know', note: 'In languages such as C, an **array** holds values of one type only. Python\'s everyday collection is the list, which can mix types.' },
    ]},
    { h: 'Changing an item', items: [
      'Lists are **mutable**, so you can replace an item by its index.',
      { code: py`
lst = [0, 1, 2, 3]
lst[0] = 1000
print(lst)` },
    ]},
    { h: 'Joining and repeating', items: [
      '`+` joins two lists into a new one, so the order matters. `*` repeats a list.',
      { code: py`
lst1 = [1, 2, 3]
lst2 = [4, 5, 6]
print(lst1 + lst2)
print(lst2 + lst1)
print(lst1 * 2)` },
    ]},
    { h: 'Adding items', items: [
      { sheet: 'List methods', table: { head: ['Method', 'What it does'], rows: [
        ['`append(x)`', 'Adds one item at the end'],
        ['`extend(list)`', 'Adds every item of another list at the end'],
        ['`insert(i, x)`', 'Puts an item at index `i`'],
        ['`pop()`', 'Removes the last item and returns it'],
        ['`pop(i)`', 'Removes the item at index `i` and returns it'],
        ['`remove(x)`', 'Removes the first item equal to `x`'],
        ['`clear()`', 'Empties the list'],
        ['`count(x)`', 'Counts how many times `x` appears'],
        ['`index(x)`', 'Gives the index of the first `x`'],
        ['`sort()`', 'Sorts the list, smallest first'],
      ]}},
      { code: py`
lst = [1, 2, 3]
lst.append(4)
print(lst)
lst.extend([5, 6])
print(lst)
lst.insert(0, 0)
print(lst)` },
    ]},
    { h: 'Removing items', items: [
      '`pop()` takes an item out by **position**. With no index it takes the last one. `remove()` takes out the first item equal to a **value**.',
      { code: py`
lst = [6, 7, 8, 9, 10]
last = lst.pop()
print(last, lst)
lst.pop(0)
print(lst)
lst.remove(8)
print(lst)
lst.clear()
print(lst)` },
      { title: 'Watch out for', note: '`remove()` only takes out the first match, and raises a **ValueError** if the value isn\'t in the list.' },
    ]},
    { h: 'Finding and sorting', items: [
      '`count()` and `index()` search the list. `sort()` puts it in order, and `reverse=True` makes that largest first.',
      { code: py`
lst = [1, 2, 23, 45, 5, 4, 4]
print(lst.count(4))
print(lst.index(4))   # the first 4 only

lst.sort()
print(lst)
lst.sort(reverse=True)
print(lst)
print(sum(lst))` },
      { title: 'Common mix-up', note: '`sort()` changes the list itself and returns `None`, so `lst = lst.sort()` loses your list. Use `sorted(lst)` when you want a new sorted list.' },
    ]},
    { h: 'Lists inside lists', items: [
      'An item can itself be a list. This is a **nested list**. Use one index for the inner list and a second for the item inside it.',
      { code: py`
lst = [0, 1, 2, 3, [4, 5, 6]]
print(lst[4])
print(lst[4][0])
print(len(lst))` },
      'A list made only of lists works like a table: the first index picks the row and the second picks the column.',
      { code: py`
lst = [[1, 2, 3], [4, 5, 6]]
print(lst[0])
print(lst[0][0])
print(lst[1][2])
print(lst[-1][-1])`, label: 'From your code' },
    ]},
    { h: 'Going through a list', items: [
      'Loop over the items directly, or over their indexes when you also need the position.',
      { code: py`
fruits = ["apple", "banana", "kiwi"]

for fruit in fruits:
    print(fruit)

for i in range(len(fruits)):
    print(i, fruits[i])` },
    ]},
  ],
  terms: [
    ['List', 'An ordered, changeable collection of values in square brackets.'],
    ['Element', 'One value in a list. Also called an item.'],
    ['Mutable', 'Can be changed after it is made.'],
    ['Method', 'A function that belongs to a value and is called with a dot, such as `lst.append(4)`.'],
    ['Nested list', 'A list inside another list.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`
lst = [1, 2]
lst.append([3, 4])
print(len(lst))`, o: ['3', '4', '2', 'An error'], a: 0, why: '`append()` adds one item, and here that item is a whole list. `extend()` would give 4.' },
    { q: 'What does this print?', code: py`
lst = [10, 20, 30]
lst.insert(1, 15)
print(lst)`, o: ['[10, 15, 20, 30]', '[15, 10, 20, 30]', '[10, 15, 30]', '[10, 20, 30, 15]'], a: 0 },
    { q: 'What does this print?', code: py`
lst = [5, 6, 7]
print(lst.pop(0))`, o: ['5', '[6, 7]', '7', 'None'], a: 0, why: '`pop()` returns the item it removed.' },
    { q: 'What does this print?', code: py`print([4, 8, 4, 9].index(4))`, o: ['0', '2', '[0, 2]', '1'], a: 0 },
    { q: 'What does this print?', code: py`
lst = [3, 1, 2]
lst = lst.sort()
print(lst)`, o: ['None', '[1, 2, 3]', '[3, 1, 2]', 'An error'], a: 0, why: '`sort()` changes the list in place and returns `None`.' },
    { q: 'What does this print?', code: py`print([1, 2] * 2)`, o: ['[1, 2, 1, 2]', '[2, 4]', '[1, 1, 2, 2]', 'An error'], a: 0 },
  ],
  tasks: [
    { t: 'Add 40 to the end of the list and 5 to the start, then print the list.', start: py`
lst = [10, 20, 30]
`, expect: '[5, 10, 20, 30, 40]', sol: py`
lst = [10, 20, 30]
lst.append(40)
lst.insert(0, 5)
print(lst)` },
    { t: 'Print the marks from highest to lowest, then their average.', start: py`
marks = [70, 95, 80, 55]
`, expect: py`
[95, 80, 70, 55]
75.0`, sol: py`
marks = [70, 95, 80, 55]
marks.sort(reverse=True)
print(marks)
print(sum(marks) / len(marks))` },
    { t: 'Use a loop to print only the even numbers in the list, one per line.', start: py`
nums = [3, 8, 11, 6, 2]
`, expect: py`
8
6
2`, sol: py`
nums = [3, 8, 11, 6, 2]
for n in nums:
    if n % 2 == 0:
        print(n)` },
  ],
},

/* ------------------------------------------------------------------ 25 */
{
  n: '25', slug: 'tuples', title: 'Tuples', group: 'Collections',
  short: 'A collection like a list, but one that can\'t be changed after you make it.',
  lede: 'A tuple holds values in order, inside round brackets. Unlike a list, it is immutable: once made, its items stay as they are.',
  sections: [
    { h: 'Making a tuple', items: [
      'Write the values between round brackets, separated by commas. Like a list, a tuple can mix types, and indexing works the same way.',
      { code: py`
tup = (170, 180)
print(type(tup))
print(f"First element : {tup[0]}")
print(f"Last element : {tup[-1]}")
print(f"Length : {len(tup)}")` },
    ]},
    { h: 'Tuples can\'t be changed', items: [
      'A tuple is **immutable**. There is no `append()`, `pop()` or `sort()`, and replacing an item is an error. Run this to see it:',
      { code: py`
tup = (170, 180)
tup[1] = 67   # TypeError` },
      'You can still point the variable at a **new** tuple. The old one isn\'t changed, it is replaced.',
      { code: py`
tup = (170, 180)
tup = (170, 67)
print(tup)

fruits = ("apple", "banana", "kiwi")
fruits += ("grapefruit",)
print(fruits)` },
      '`fruits += ("grapefruit",)` means `fruits = fruits + ("grapefruit",)`: it joins two tuples into a new one, so nothing immutable is broken.',
      { sheet: 'List or tuple?', table: { head: ['', 'List', 'Tuple'], rows: [
        ['Written with', '`[1, 2]`', '`(1, 2)`'],
        ['Can be changed', 'Yes', 'No'],
        ['Mixed types', 'Yes', 'Yes'],
        ['Methods', '`append()`, `pop()`, `sort()` and more', 'Only `count()` and `index()`'],
        ['Good for', 'Items that come and go', 'Values that belong together and stay fixed'],
      ]}},
    ]},
    { h: 'A tuple with one item', items: [
      'Round brackets around a single value don\'t make a tuple. It is the **comma** that does.',
      { code: py`
num = (9)
print(type(num))

num = (9,)
print(type(num))` },
    ]},
    { h: 'Looking things up', items: [
      '`min()`, `max()`, `len()`, `count()` and `index()` only read the tuple, so they all work.',
      { code: py`
tup = (67, 67, 69, 45, 54, 12, 325, 45)
print(f"Minimum : {min(tup)}")
print(f"Maximum : {max(tup)}")
print(f"How many 67s : {tup.count(67)}")
print(f"Index of 45 : {tup.index(45)}")` },
      { title: 'Watch out for', note: '`tup.index(1000)` raises a **ValueError** if 1000 isn\'t in the tuple. `tup[20]` raises an **IndexError** if there is no item 20.' },
    ]},
    { h: 'Going through the items', items: [
      'Visiting every item in turn is called **traversal**. Loop over the items directly, or over their indexes with `range(len(...))`.',
      { code: py`
fruits = ("apple", "banana", "kiwi")

for fruit in fruits:
    print(fruit)

for i in range(len(fruits)):
    print(i, fruits[i])` },
      'The first way is simpler. Use the second when you also need the position. Both work on lists and strings too.',
    ]},
    { h: 'Converting to and from a list', items: [
      'To edit the items, convert to a list with `list()`, change it, then convert back with `tuple()`.',
      { code: py`
tup = (3, 1, 2)
lst = list(tup)
lst.sort()
tup = tuple(lst)
print(tup)` },
    ]},
  ],
  terms: [
    ['Tuple', 'An ordered collection of values that can\'t be changed, written in round brackets.'],
    ['Immutable', 'Can\'t be changed after it is made.'],
    ['Traversal', 'Visiting every item of a collection in turn.'],
    ['tuple()', 'Converts a list or other collection to a tuple.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`print(type((5)))`, o: ['<class \'int\'>', '<class \'tuple\'>', '<class \'list\'>', 'An error'], a: 0, why: 'Without a comma, the brackets do nothing. `(5,)` is a tuple.' },
    { q: 'What happens here?', code: py`
t = (1, 2, 3)
t[0] = 9`, o: ['A TypeError', 't becomes (9, 2, 3)', 'A ValueError', 'Nothing, the line is ignored'], a: 0, why: 'Tuples are immutable, so items can\'t be replaced.' },
    { q: 'What does this print?', code: py`
t = (1, 2)
t += (3,)
print(t)`, o: ['(1, 2, 3)', '(1, 2)', '(1, 2, (3,))', 'An error'], a: 0, why: 'This makes a new tuple and stores it in `t`.' },
    { q: 'What does this print?', code: py`print((4, 7, 4, 4).count(4))`, o: ['3', '4', '0', '1'], a: 0 },
    { q: 'What happens here?', code: py`
t = (3, 1, 2)
t.sort()`, o: ['An AttributeError', 't becomes (1, 2, 3)', 'A new list is returned', 'Nothing happens'], a: 0, why: 'Sorting in place would change the tuple, so tuples have no `sort()`. `sorted(t)` returns a new sorted list.' },
  ],
  tasks: [
    { t: 'Add `"mango"` to the end of the tuple, then print it.', start: py`
fruits = ("apple", "kiwi")
`, expect: '(\'apple\', \'kiwi\', \'mango\')', hint: 'Join it to a one-item tuple. Remember the comma.', sol: py`
fruits = ("apple", "kiwi")
fruits += ("mango",)
print(fruits)` },
    { t: 'Print the difference between the largest and smallest values in the tuple.', start: py`
marks = (67, 91, 45, 78)
`, expect: '46', sol: py`
marks = (67, 91, 45, 78)
print(max(marks) - min(marks))` },
    { t: 'Print each fruit with its position, starting at 1: `1 apple`, then `2 banana`, then `3 kiwi`.', start: py`
fruits = ("apple", "banana", "kiwi")
`, expect: py`
1 apple
2 banana
3 kiwi`, sol: py`
fruits = ("apple", "banana", "kiwi")
for i in range(len(fruits)):
    print(i + 1, fruits[i])` },
  ],
},

/* ------------------------------------------------------------------ 26 */
{
  n: '26', slug: 'slicing', title: 'Slicing', group: 'Collections',
  short: 'Taking part of a string, list or tuple with [start:stop:step].',
  lede: 'A slice copies out part of a string, list or tuple. You say where to start and where to stop.',
  sections: [
    { h: 'Start and stop', items: [
      '`text[start:stop]` takes the items from `start` up to, but **not including**, `stop`. This is the same rule as `range()`.',
      { code: py`
text = "Hello world"
print(text[0:4])
print(text[0:5])
print(text[6:11])` },
      'A handy check: `stop - start` is the number of items you get, so `[0:5]` gives five.',
    ]},
    { h: 'Leaving a part out', items: [
      'A missing start means "from the beginning". A missing stop means "to the end". Negative numbers count from the end.',
      { sheet: 'Slices', table: { head: ['Slice', 'Meaning', 'For `"Python"`'], rows: [
        ['`s[1:4]`', 'Index 1 up to 3', '`"yth"`'],
        ['`s[:2]`', 'The first two', '`"Py"`'],
        ['`s[2:]`', 'Everything from index 2', '`"thon"`'],
        ['`s[-2:]`', 'The last two', '`"on"`'],
        ['`s[::2]`', 'Every second item', '`"Pto"`'],
        ['`s[::-1]`', 'Everything, reversed', '`"nohtyP"`'],
      ]}},
      { code: py`
text = "Hello world"
print(text[:5])
print(text[6:])
print(text[-5:])` },
    ]},
    { h: 'Step', items: [
      'A third number sets the **step**. `[0:6:2]` takes every second item, and a step of `-1` goes backwards.',
      { code: py`
text = "Hello world"
print(text[0:6:2])
print(text[::-1])` },
    ]},
    { h: 'Slicing lists and tuples', items: [
      'A slice has the same type as the original: a slice of a tuple is a tuple, and a slice of a list is a list.',
      { code: py`
fruits = ("apple", "banana", "kiwi", "mango", "strawberry")
print(fruits[2:5])
print(fruits[2:50])
print(fruits[20:50])` },
      'Going past the end is fine. Python gives whatever is there, and an empty result if there is nothing.',
      { title: 'Common mix-up', note: 'A single index isn\'t so forgiving. `fruits[20]` raises an **IndexError**, while `fruits[20:50]` gives an empty tuple, `()`.' },
    ]},
    { h: 'Replacing part of a list', items: [
      'Lists can be changed, so you can assign to a slice and replace several items at once.',
      { code: py`
numbers = [2, 5, 1, 8, 4]
print(numbers[1:4])

numbers[2:4] = [3, 7]
print(numbers)`, label: 'From your quiz' },
      'Here `numbers[2:4]` was `[1, 8]`. This doesn\'t work on strings or tuples, because they are immutable.',
    ]},
  ],
  terms: [
    ['Slice', 'A part of a string, list or tuple, taken with `[start:stop:step]`.'],
    ['Start', 'The index of the first item to take. Defaults to the beginning.'],
    ['Stop', 'The index to stop before. Defaults to the end.'],
    ['Step', 'How far to move each time. Defaults to 1, and `-1` goes backwards.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`print("Python"[1:4])`, o: ['yth', 'ytho', 'Pyt', 'Pyth'], a: 0, why: 'Index 4 is the stop, so it is left out.' },
    { q: 'What does this print?', code: py`print([2, 5, 1, 8, 4][1:4])`, o: ['[5, 1, 8]', '[5, 1, 8, 4]', '[2, 5, 1]', '[2, 5, 1, 8]'], a: 0 },
    { q: 'What does this print?', code: py`print("Python"[::-1])`, o: ['nohtyP', 'Python', 'n', 'An error'], a: 0 },
    { q: 'What does this print?', code: py`print([1, 2, 3][5:9])`, o: ['[]', 'None', '[3]', 'An error'], a: 0, why: 'A slice past the end gives an empty list, not an error.' },
    { q: 'What does this print?', code: py`
n = [2, 5, 1, 8, 4]
n[2:4] = [3, 7]
print(n)`, o: ['[2, 5, 3, 7, 4]', '[2, 3, 7, 8, 4]', '[2, 5, 3, 7]', '[2, 5, [3, 7], 4]'], a: 0 },
    { q: 'What does this print?', code: py`print("abcdef"[-3:])`, o: ['def', 'abc', 'cde', 'd'], a: 0 },
  ],
  tasks: [
    { t: 'Using slices, print the first word of `text`, then the second word, each on its own line.', start: py`
text = "Hello world"
`, expect: py`
Hello
world`, sol: py`
text = "Hello world"
print(text[:5])
print(text[6:])` },
    { t: 'Print `True` if `word` reads the same backwards, otherwise `False`.', start: py`
word = "level"
`, expect: 'True', hint: 'Compare the word with its reverse.', sol: py`
word = "level"
print(word == word[::-1])` },
    { t: 'Replace the middle three numbers with `[0, 0, 0]` using one slice, then print the list.', start: py`
nums = [1, 2, 3, 4, 5]
`, expect: '[1, 0, 0, 0, 5]', sol: py`
nums = [1, 2, 3, 4, 5]
nums[1:4] = [0, 0, 0]
print(nums)` },
  ],
},

/* ------------------------------------------------------------------ 27 */
{
  n: '27', slug: 'dictionaries', title: 'Dictionaries', group: 'Collections',
  short: 'Storing values under keys, so you can look them up by name instead of position.',
  lede: 'A dictionary stores key-value pairs. You look a value up by its key, the way you look up a word to find its meaning.',
  sections: [
    { h: 'Making a dictionary', items: [
      'Write each pair as `key: value` between curly brackets. An empty pair of brackets, `{}`, is an empty dictionary.',
      { code: py`
numbers = {1: "One", 2: "Two"}
print(numbers)
print(type(numbers))` },
      'Other languages call this a **hash map** or an unordered map.',
      { title: 'Watch out for', note: 'Avoid naming a dictionary `map`. It works, but `map()` is a built-in function, and the name hides it for the rest of the program.' },
    ]},
    { h: 'Looking up a value', items: [
      'Put the **key** in square brackets, not a position.',
      { code: py`
ages = {"Asha": 20, "Ravi": 22}
print(ages["Asha"])
print(ages.get("Meena"))
print("Ravi" in ages)` },
      'A key that isn\'t there raises a **KeyError**. `get()` returns `None` instead, and `in` checks whether a key exists.',
    ]},
    { h: 'Adding and changing', items: [
      'Assigning to a new key adds a pair. Assigning to a key that exists replaces its value.',
      { code: py`
ages = {"Asha": 20}
ages["Ravi"] = 22
ages["Asha"] = 21
print(ages)` },
      { sheet: 'Dictionaries', table: { head: ['Code', 'What it does'], rows: [
        ['`d[key]`', 'Gets the value. KeyError if the key is missing'],
        ['`d.get(key)`', 'Gets the value, or `None` if the key is missing'],
        ['`d[key] = value`', 'Adds the pair, or replaces the value'],
        ['`del d[key]`', 'Removes the pair'],
        ['`key in d`', '`True` if the key exists'],
        ['`len(d)`', 'The number of pairs'],
      ]}},
    ]},
    { h: 'Keys are unique', items: [
      'Each key can appear only once. If you write the same key twice, the last value wins. Values can repeat as often as you like.',
      { code: py`
numbers = {1: "One", 2: "Two", 1: "Uno"}
print(numbers)
print(len(numbers))` },
      'A key also has to be immutable, such as a string, a number or a tuple. A list can\'t be a key.',
    ]},
    { h: 'Looping over a dictionary', items: [
      'A `for` loop goes over the keys. Use `items()` to get each key and value together.',
      { code: py`
ages = {"Asha": 20, "Ravi": 22}

for name in ages:
    print(name)

for name, age in ages.items():
    print(f"{name} is {age}")` },
    ]},
  ],
  terms: [
    ['Dictionary', 'A collection of key-value pairs in curly brackets.'],
    ['Key', 'What you look a value up by. Each key is unique.'],
    ['Value', 'What is stored under a key. Values can repeat.'],
    ['KeyError', 'The error raised when you look up a key that isn\'t there.'],
    ['Hash map', 'The name for a dictionary in many other languages.'],
  ],
  quiz: [
    { q: 'What does this print?', code: py`
d = {"a": 1, "b": 2}
print(d["b"])`, o: ['2', 'b', '1', 'An error'], a: 0 },
    { q: 'What does this print?', code: py`
d = {1: "One", 1: "Uno"}
print(d)`, o: ['{1: \'Uno\'}', '{1: \'One\'}', '{1: \'One\', 1: \'Uno\'}', 'An error'], a: 0, why: 'Keys are unique, so the last value replaces the first.' },
    { q: 'What happens here?', code: py`
d = {1: "One"}
print(d[0])`, o: ['A KeyError', 'One', 'None', 'An IndexError'], a: 0, why: 'Square brackets look up a key, and there is no key 0.' },
    { q: 'What does this print?', code: py`print(type({}))`, o: ['<class \'dict\'>', '<class \'set\'>', '<class \'list\'>', 'An error'], a: 0 },
    { q: 'What does this print?', code: py`
d = {"a": 1}
d["b"] = 2
d["a"] = 5
print(len(d))`, o: ['2', '3', '1', '5'], a: 0, why: '`"b"` is added, and `"a"` only gets a new value.' },
  ],
  tasks: [
    { t: 'Add the key `3` with the value `"Three"`, then print the dictionary.', start: py`
numbers = {1: "One", 2: "Two"}
`, expect: '{1: \'One\', 2: \'Two\', 3: \'Three\'}', sol: py`
numbers = {1: "One", 2: "Two"}
numbers[3] = "Three"
print(numbers)` },
    { t: 'Print the total price of everything in the dictionary.', start: py`
prices = {"pen": 10, "book": 60, "bag": 450}
`, expect: '520', hint: 'Loop over the keys and add up `prices[item]`.', sol: py`
prices = {"pen": 10, "book": 60, "bag": 450}
total = 0
for item in prices:
    total += prices[item]
print(total)` },
    { t: 'Count how many times each letter appears in `word`, storing the counts in a dictionary. Then print it.', start: py`
word = "hello"
counts = {}
`, expect: '{\'h\': 1, \'e\': 1, \'l\': 2, \'o\': 1}', sol: py`
word = "hello"
counts = {}
for letter in word:
    if letter in counts:
        counts[letter] += 1
    else:
        counts[letter] = 1
print(counts)` },
  ],
},
];
