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
];
