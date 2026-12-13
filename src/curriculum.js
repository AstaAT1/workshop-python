// YouAI Python Workshop V3 — English, standard-library-first curriculum.
export const stages = [
  {
    "id": "setup",
    "title": "Getting started",
    "subtitle": "Install Python, run a file, and learn how to read errors.",
    "concept": "Python executes instructions in order. The interpreter runs .py files; VS Code is an editor, not the interpreter. Use Python 3.11 or newer. You can work entirely offline after installing Python and VS Code.",
    "snippet": "print(\"Hello, Python!\")\n# A comment is ignored by Python.\nprint(2 + 3)",
    "takeaways": [
      "Check the Python version before starting.",
      "Save your .py file before running it.",
      "Use four spaces per indentation level.",
      "Read the last line of an error first."
    ],
    "mistakes": "Do not type terminal commands into a Python file or the >>> interactive prompt.",
    "notes": [
      "Install Python from python.org (or your operating system package manager) and the Microsoft Python extension in VS Code. On Windows, enable Add Python to PATH if offered.",
      "Open a folder named python-practice. Use the command palette: Python: Select Interpreter. In the integrated terminal use python --version, python3 --version or py --version, depending on your system. Use the working command consistently.",
      "Create hello.py, save it, and run python hello.py (or python3 hello.py / py hello.py). The terminal must be in the folder containing the file.",
      "A syntax error means Python could not parse the code. A runtime error occurs during execution. A logic error can produce wrong output without crashing."
    ],
    "challenges": [
      {
        "title": "First Python script",
        "task": "Create hello.py. Print Hello, Python! and then the result of 2 + 3. Run the file from the terminal.",
        "example": "Hello, Python!\n5",
        "solution": "print(\"Hello, Python!\")\nprint(2 + 3)",
        "hint": "Use print twice.",
        "walkthrough": [
          "Create and save a .py file.",
          "Open the terminal in its folder.",
          "Run the file using your Python command."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "Run the file twice; both runs show the same two lines."
        ],
        "optional": false
      },
      {
        "title": "Fix your first error",
        "task": "Run the broken line print(\"Hello\" and read the SyntaxError. Correct it and run the script again.",
        "example": "Hello",
        "solution": "print(\"Hello\")",
        "hint": "Check the closing parenthesis.",
        "walkthrough": [
          "Read the error message.",
          "Find the unmatched parenthesis.",
          "Fix, save and rerun."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "Corrected file exits without an error."
        ],
        "optional": false
      }
    ],
    "category": "core",
    "prerequisites": "None — start here.",
    "objective": "Install Python, run a file, and learn how to read errors.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "variables",
    "title": "Variables & types",
    "subtitle": "Start with values, names, input, and readable output.",
    "concept": "A variable is a name pointing to a value. Python discovers a value’s type at runtime: int, float, str, bool, or None. Use descriptive snake_case names, convert user input explicitly, and explore values with print() and type(). Early exercises assume valid input.",
    "snippet": "name = \"Alex\"       # str\nage = 19            # int\nheight = 1.78       # float\nis_student = True  # bool\nprint(f\"{name} is {age} years old\")",
    "takeaways": [
      "input() always returns a string.",
      "Use int() or float() to convert numerical text.",
      "Use f-strings for readable output.",
      "Use = for assignment; comparison operators come next."
    ],
    "mistakes": "Avoid mixing a string and an integer with +. Convert first, or use an f-string.",
    "challenges": [
      {
        "title": "Personal introduction",
        "task": "Ask for a name, age, and city. Print one friendly sentence containing all three values.",
        "example": "Input: Maya, 21, Rabat → \"Maya is 21 years old and lives in Rabat.\"",
        "solution": "name = input(\"Name: \")\nage = int(input(\"Age: \"))\ncity = input(\"City: \")\nprint(f\"{name} is {age} years old and lives in {city}.\")",
        "hint": "Build the final sentence with an f-string.",
        "walkthrough": [
          "Read three inputs and store them in descriptively named variables.",
          "Convert the age to int to make it usable for calculations.",
          "Interpolate the variables in an f-string."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "Maya,21,Rabat → Maya is 21 years old and lives in Rabat.",
          "Ava,0,Safi → Ava is 0 years old and lives in Safi."
        ]
      },
      {
        "title": "Swap two values",
        "task": "Read two values and swap them without losing either value.",
        "example": "Before: first = \"tea\", second = \"coffee\" → After: coffee, tea",
        "solution": "first = input(\"First: \")\nsecond = input(\"Second: \")\ntemporary = first\nfirst = second\nsecond = temporary\nprint(first, second)",
        "hint": "Store the first value temporarily before overwriting it.",
        "walkthrough": [
          "Save first in a temporary variable.",
          "Copy second into first.",
          "Copy the saved value into second."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "tea, coffee → coffee tea",
          "a, a → a a"
        ]
      },
      {
        "title": "Type detective",
        "task": "Create one integer, one float, one string, one boolean and None. Print each value and its type.",
        "example": "Output includes: <class 'int'> and <class 'NoneType'>",
        "solution": "print(7, type(7))\nprint(3.14, type(3.14))\nprint(\"Python\", type(\"Python\"))\nprint(False, type(False))\nprint(None, type(None))",
        "hint": "The built-in type() function shows the type of a value.",
        "walkthrough": [
          "Create five values of different types.",
          "Call type() on each value.",
          "Print each value and its type without using loops."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "Check int, float, str, bool and NoneType appear."
        ]
      },
      {
        "title": "Input is text",
        "task": "Read a numeric-looking value. Print its type before conversion and the type after converting to int.",
        "example": "Input 42 → str, int",
        "solution": "value = input(\"Number: \")\nprint(type(value))\nnumber = int(value)\nprint(type(number))",
        "hint": "input() returns str even when you type digits.",
        "walkthrough": [
          "Read text.",
          "Inspect its type.",
          "Convert and inspect again."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "42 → str then int",
          "007 → int value 7 after conversion"
        ],
        "optional": false
      }
    ],
    "category": "core",
    "notes": [
      "A name refers to an object. Assignment binds or rebinds a name; it does not require a type declaration. Use type(value) to inspect a value.",
      "int holds integers, float approximates real numbers, str stores text, bool is True or False, and None represents absence. Use None rather than a magic number for missing data.",
      "input() always returns text. int(\"12\") produces 12; float(\"2.5\") produces 2.5; str(12) produces \"12\". Invalid numeric text raises ValueError; error handling comes later.",
      "Use f-strings: f\"Age: {age}\". Expressions inside braces are evaluated. Comments begin with #. Use lowercase snake_case names and avoid names such as str or list."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Getting started.",
    "objective": "Start with values, names, input, and readable output.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "operators",
    "title": "Operators",
    "subtitle": "Understand arithmetic, comparison, assignment, and boolean expressions.",
    "concept": "Operators transform values or compare them. Learn addition, division, integer division, modulo, exponentiation, augmented assignments, and comparison operators. Python uses and, or, not for boolean logic.",
    "snippet": "print(17 // 5)      # 3\nprint(17 % 5)       # 2\nprint(2 ** 4)       # 16\nprint(5 != 3 and 7 >= 7)  # True",
    "takeaways": [
      "// gives floor division; % gives a remainder.",
      "** means exponentiation.",
      "and / or short-circuit left to right.",
      "Python comparisons can be chained: 0 < n < 10."
    ],
    "mistakes": "Do not confuse / with //, and do not use && or || from JavaScript.",
    "challenges": [
      {
        "title": "Temperature converter",
        "task": "Ask for a temperature in Celsius and display its Fahrenheit equivalent. Use F = C × 9/5 + 32.",
        "example": "Input: 20 → Output: 68.0°F",
        "solution": "celsius = float(input(\"Celsius: \"))\nfahrenheit = celsius * 9 / 5 + 32\nprint(f\"{fahrenheit}°F\")",
        "hint": "Use float() so decimal temperatures work.",
        "walkthrough": [
          "Read the Celsius value as float.",
          "Apply the formula in the correct arithmetic order.",
          "Display the calculated result."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "0 → 32.0°F",
          "-40 → -40.0°F"
        ]
      },
      {
        "title": "Seconds to minutes",
        "task": "Given a duration in seconds, calculate how many whole minutes and remaining seconds it contains.",
        "example": "Input: 137 → Output: 2 minutes and 17 seconds",
        "solution": "duration = int(input(\"Seconds: \"))\nminutes = duration // 60\nseconds = duration % 60\nprint(f\"{minutes} minutes and {seconds} seconds\")",
        "hint": "Use // and % rather than ordinary division.",
        "walkthrough": [
          "Divide by 60 using // for complete minutes.",
          "Use % 60 to get the remainder.",
          "Show both parts in one sentence."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "0 → 0 minutes and 0 seconds",
          "60 → 1 minutes and 0 seconds"
        ]
      },
      {
        "title": "Receipt total",
        "task": "Read a unit price and a quantity. Display the total with exactly two decimal places.",
        "example": "Price: 12.5, Quantity: 3 → Total: 37.50",
        "solution": "price = float(input(\"Price: \"))\nquantity = int(input(\"Quantity: \"))\ntotal = price * quantity\nprint(f\"Total: {total:.2f}\")",
        "hint": "Format currency-like decimals with :.2f.",
        "walkthrough": [
          "Convert money to float and quantity to int for this introductory example.",
          "Multiply price by quantity.",
          "Format the output to two decimal places. For production money handling, learn decimal.Decimal."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "12.5,3 → Total: 37.50",
          "5,0 → Total: 0.00"
        ]
      },
      {
        "title": "Simple interest",
        "task": "Ask for principal, annual interest rate (percentage), and number of years. Calculate simple interest.",
        "example": "1000 at 5% for 2 years → 100 interest",
        "solution": "principal = float(input(\"Principal: \"))\nrate = float(input(\"Annual rate (%): \"))\nyears = float(input(\"Years: \"))\ninterest = principal * rate * years / 100\nprint(f\"Interest: {interest:.2f}\")",
        "hint": "Simple interest equals principal × rate × time / 100.",
        "walkthrough": [
          "Read three numerical values.",
          "Use the percentage formula.",
          "Format the answer to two decimal places."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "1000,5,2 → Interest: 100.00",
          "100,0,2 → Interest: 0.00"
        ]
      },
      {
        "title": "Three-digit extractor",
        "task": "Read a positive three-digit integer and output its hundreds, tens, and units digits separately.",
        "example": "Input: 482 → 4, 8, 2",
        "solution": "n = int(input(\"Three-digit number: \"))\nhundreds = n // 100\ntens = (n // 10) % 10\nunits = n % 10\nprint(hundreds, tens, units)",
        "hint": "Use integer division to move digits and modulo to keep the last digit.",
        "walkthrough": [
          "Divide by 100 for hundreds.",
          "Divide by 10 then take % 10 for tens.",
          "Use % 10 for the units digit."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "100 → 1 0 0",
          "999 → 9 9 9"
        ]
      },
      {
        "title": "Leap-year rule",
        "task": "Determine if a year is a leap year: divisible by 4, except centuries must also be divisible by 400.",
        "example": "2000 → True; 1900 → False; 2024 → True",
        "solution": "year = int(input(\"Year: \"))\nleap = year % 400 == 0 or (year % 4 == 0 and year % 100 != 0)\nprint(leap)",
        "hint": "Combine or and and with parentheses.",
        "walkthrough": [
          "A multiple of 400 is always a leap year.",
          "Otherwise a year needs divisibility by 4 but not by 100.",
          "Combine both conditions."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": false,
        "tests": [
          "1900 → False",
          "2000 → True; 2024 → True"
        ]
      }
    ],
    "category": "core",
    "notes": [
      "Arithmetic: +, -, *, /, //, %, **. / returns a float, // rounds down (including negatives), and % gives the corresponding remainder. Parentheses make precedence explicit.",
      "Comparison operators produce bool: ==, !=, <, <=, >, >=. Use = only for assignment. Update a value with +=, -= or *=.",
      "and requires both conditions, or requires at least one, not negates a truth value. and/or short-circuit; comparisons such as 0 <= score <= 100 can be chained.",
      "Early numeric exercises assume valid input unless the task asks for validation. We handle conversion errors later. Format decimal output using f\"{price:.2f}\"."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Variables & types.",
    "objective": "Understand arithmetic, comparison, assignment, and boolean expressions.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "conditions",
    "title": "Conditions",
    "subtitle": "Teach your programs to make decisions with if, elif, and else.",
    "concept": "Conditional branches execute only when their condition is true. Python uses indentation to define a block, not curly braces. Each if/elif/else chain selects at most one branch.",
    "snippet": "score = 78\nif score >= 90:\n    print(\"Excellent\")\nelif score >= 60:\n    print(\"Passed\")\nelse:\n    print(\"Try again\")",
    "takeaways": [
      "Indent blocks consistently using four spaces.",
      "Order elif cases carefully.",
      "Boolean expressions determine the branch.",
      "Use else for remaining cases."
    ],
    "mistakes": "A broad condition placed before a specific one can make a later branch unreachable.",
    "challenges": [
      {
        "title": "Grade classifier",
        "task": "Read a score from 0 to 100 and print A (90+), B (80+), C (70+), D (60+), or F. Reject scores outside that range.",
        "example": "85 → B",
        "solution": "score = int(input(\"Score: \"))\nif not 0 <= score <= 100:\n    print(\"Invalid score\")\nelif score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")\nelif score >= 70:\n    print(\"C\")\nelif score >= 60:\n    print(\"D\")\nelse:\n    print(\"F\")",
        "hint": "Test from the highest threshold down.",
        "walkthrough": [
          "Start with >= 90.",
          "Add descending elif branches.",
          "Handle remaining scores with else."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "-1 and 101 → Invalid score",
          "60 → D; 59 → F; 90 → A"
        ],
        "optional": false
      },
      {
        "title": "Ticket pricing",
        "task": "Children under 12 pay 5, adults under 65 pay 12, and seniors pay 8. Read age and print the ticket price. Reject negative ages.",
        "example": "Age 70 → 8",
        "solution": "age = int(input(\"Age: \"))\nif age < 0:\n    print(\"Invalid age\")\nelif age < 12:\n    print(5)\nelif age < 65:\n    print(12)\nelse:\n    print(8)",
        "hint": "An elif only runs when preceding conditions were false.",
        "walkthrough": [
          "Check the youngest age range.",
          "Check adults up to 64.",
          "Handle seniors in else."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "-1 → Invalid age",
          "11 → 5; 12 → 12; 65 → 8"
        ],
        "optional": false
      },
      {
        "title": "Positive, negative, or zero",
        "task": "Read a number and classify its sign.",
        "example": "-4 → Negative",
        "solution": "n = float(input(\"Number: \"))\nif n > 0:\n    print(\"Positive\")\nelif n < 0:\n    print(\"Negative\")\nelse:\n    print(\"Zero\")",
        "hint": "Check two strict inequalities, then else.",
        "walkthrough": [
          "Compare with zero for positive.",
          "Compare with zero for negative.",
          "Zero is the only remaining possibility."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "-1 → Negative",
          "0 → Zero; 1 → Positive"
        ]
      },
      {
        "title": "Largest of three",
        "task": "Read three different integers and print the largest without calling max().",
        "example": "7, 12, 3 → 12",
        "solution": "a = int(input(\"A: \"))\nb = int(input(\"B: \"))\nc = int(input(\"C: \"))\nif a >= b and a >= c:\n    print(a)\nelif b >= a and b >= c:\n    print(b)\nelse:\n    print(c)",
        "hint": "A candidate must be at least as large as both others.",
        "walkthrough": [
          "Check whether a beats b and c.",
          "If not, check b against both.",
          "The remaining maximum is c."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "1,9,3 → 9",
          "-5,-2,-9 → -2"
        ]
      },
      {
        "title": "Password length gate",
        "task": "Read a password and display Short if it has fewer than 8 characters, Good if 8–15, and Long otherwise.",
        "example": "\"secure123\" → Good",
        "solution": "password = input(\"Password: \")\nlength = len(password)\nif length < 8:\n    print(\"Short\")\nelif length <= 15:\n    print(\"Good\")\nelse:\n    print(\"Long\")",
        "hint": "Use len() to count characters.",
        "walkthrough": [
          "Get the string length.",
          "Compare it with the lower threshold.",
          "Use elif for the middle range."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "7 characters → Short",
          "8 and 15 → Good; 16 → Long"
        ]
      },
      {
        "title": "Basic calculator",
        "task": "Read two numbers and an operator (+, -, *, /). Perform the operation; reject division by zero and unknown operators.",
        "example": "10 / 0 → Cannot divide by zero",
        "solution": "a = float(input(\"A: \"))\nop = input(\"Operator: \")\nb = float(input(\"B: \"))\nif op == \"+\":\n    print(a + b)\nelif op == \"-\":\n    print(a - b)\nelif op == \"*\":\n    print(a * b)\nelif op == \"/\":\n    print(\"Cannot divide by zero\" if b == 0 else a / b)\nelse:\n    print(\"Unknown operator\")",
        "hint": "Test the operator first and guard the / case.",
        "walkthrough": [
          "Read the numbers and operator.",
          "Implement one branch per supported symbol.",
          "Special-case division by zero and unsupported operators."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": false,
        "tests": [
          "8 / 0 → Cannot divide by zero",
          "8 ? 2 → Unknown operator; 8 + 2 → 10.0"
        ]
      },
      {
        "title": "Even or odd",
        "task": "Read an integer and print whether it is even or odd using modulo.",
        "example": "Input: 13 → Odd",
        "solution": "number = int(input(\"Number: \"))\nprint(\"Even\" if number % 2 == 0 else \"Odd\")",
        "hint": "A number is even when its remainder divided by 2 is zero.",
        "walkthrough": [
          "Use % 2 to calculate the remainder.",
          "Compare the remainder with zero.",
          "Choose a readable output."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "0 → Even",
          "-3 → Odd"
        ]
      },
      {
        "title": "Compare two numbers",
        "task": "Read two integers and say whether the first is greater, smaller, or equal to the second.",
        "example": "Input: 9, 4 → \"First is greater\"",
        "solution": "a = int(input(\"First: \"))\nb = int(input(\"Second: \"))\nif a > b:\n    print(\"First is greater\")\nelif a < b:\n    print(\"First is smaller\")\nelse:\n    print(\"Both are equal\")",
        "hint": "There are three cases: >, < and ==.",
        "walkthrough": [
          "Check the > case.",
          "Otherwise check <.",
          "If neither is true, equality remains."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "4,9 → First is smaller",
          "4,4 → Both are equal"
        ]
      },
      {
        "title": "Shopping discount",
        "task": "Calculate the total after a percentage discount. Then compare it to a 100-unit budget.",
        "example": "Price 150, discount 20% → Final 120, over budget",
        "solution": "price = float(input(\"Price: \"))\ndiscount = float(input(\"Discount (%): \"))\nfinal_price = price * (1 - discount / 100)\nprint(f\"Final: {final_price:.2f}\")\nprint(\"Within budget\" if final_price <= 100 else \"Over budget\")",
        "hint": "A 20% discount means multiplying by (1 - 0.20).",
        "walkthrough": [
          "Convert the percentage to a fraction.",
          "Calculate the price after reduction.",
          "Compare the result with the budget."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "125,20 → Within budget",
          "150,20 → Over budget"
        ]
      }
    ],
    "category": "core",
    "notes": [
      "A condition evaluates to a truth value. if starts a branch; elif is tested only if previous branches did not run; else handles the remaining case. Indent exactly four spaces.",
      "Use separate if statements when multiple actions may happen. Use one if/elif/else chain for mutually exclusive categories.",
      "The conditional expression A if condition else B selects a value; use an ordinary if statement if the logic is complex.",
      "len(text) counts characters. Test boundaries explicitly: a cutoff of 60 means check 59, 60 and 61."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Operators.",
    "objective": "Teach your programs to make decisions with if, elif, and else.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "advanced-conditions",
    "title": "Advanced conditions",
    "subtitle": "Combine rules without making your logic difficult to read.",
    "concept": "Real requirements often have several conditions, validation rules, and boundaries. Break complicated expressions into named booleans, use membership tests, and recognize truthy/falsy values. Practice nested decisions only when they improve clarity.",
    "snippet": "age = 20\nhas_ticket = True\nis_allowed = age >= 18 and has_ticket\nif is_allowed:\n    print(\"Welcome\")",
    "takeaways": [
      "Prefer clear named conditions.",
      "Use in to test membership.",
      "Use is None for identity checks with None.",
      "Not every non-empty string represents True."
    ],
    "mistakes": "Avoid checking x == True when x is already a boolean; avoid using is for string or integer equality.",
    "challenges": [
      {
        "title": "Username rules",
        "task": "A username is valid if it is between 4 and 16 characters and has no spaces.",
        "example": "\"python_dev\" → Valid; \"a b\" → Invalid",
        "solution": "username = input(\"Username: \")\nvalid_length = 4 <= len(username) <= 16\nno_spaces = \" \" not in username\nprint(\"Valid\" if valid_length and no_spaces else \"Invalid\")",
        "hint": "Use a chained comparison and the not in operator.",
        "walkthrough": [
          "Check the length range.",
          "Check whether a space is absent.",
          "Require both rules at the same time."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "abcd → Valid",
          "abc or ab cd → Invalid"
        ]
      },
      {
        "title": "Triangle validator",
        "task": "Read three side lengths. Print Valid triangle only when every side is positive and each pair sums to more than the third.",
        "example": "3, 4, 5 → Valid triangle",
        "solution": "a = float(input(\"Side A: \"))\nb = float(input(\"Side B: \"))\nc = float(input(\"Side C: \"))\npositive = a > 0 and b > 0 and c > 0\ntriangle = a + b > c and a + c > b and b + c > a\nprint(\"Valid triangle\" if positive and triangle else \"Invalid triangle\")",
        "hint": "You need all three triangle inequalities.",
        "walkthrough": [
          "Verify positive sides.",
          "Check every two sides against the third.",
          "Combine both named booleans."
        ],
        "level": "Intermediate",
        "language": "python",
        "tests": [
          "3,4,5 → Valid triangle",
          "1,2,3 or 0,2,2 → Invalid triangle"
        ],
        "optional": false
      },
      {
        "title": "Access control",
        "task": "A user can access a resource if they are an admin or if they are an active member and their account is verified.",
        "example": "admin=False, active=True, verified=True → Access granted",
        "solution": "admin = False\nactive = True\nverified = True\nallowed = admin or (active and verified)\nprint(\"Access granted\" if allowed else \"Access denied\")",
        "hint": "Parentheses make precedence readable.",
        "walkthrough": [
          "Express the admin override.",
          "Express the member requirements together.",
          "Combine using or."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "admin=True → granted even if inactive",
          "admin=False, active=True, verified=False → denied"
        ]
      },
      {
        "title": "Shipping calculator",
        "task": "Orders of 200 or more ship for free. Otherwise express shipping costs 25 and standard costs 10.",
        "example": "Total 150, express=True → shipping 25",
        "solution": "total = float(input(\"Order total: \"))\nexpress = input(\"Express? (y/n): \").lower() == \"y\"\nif total >= 200:\n    shipping = 0\nelif express:\n    shipping = 25\nelse:\n    shipping = 10\nprint(shipping)",
        "hint": "Check free shipping first.",
        "walkthrough": [
          "Check the total threshold.",
          "Otherwise decide between express and standard.",
          "Display the shipping fee."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "200,y → 0",
          "199,y → 25; 199,n → 10"
        ]
      },
      {
        "title": "Date input guard",
        "task": "Read a day and month. Reject months outside 1–12 and days outside 1–31; do not attempt a full calendar validator.",
        "example": "Month 13 → Invalid",
        "solution": "day = int(input(\"Day: \"))\nmonth = int(input(\"Month: \"))\nvalid = 1 <= month <= 12 and 1 <= day <= 31\nprint(\"Valid range\" if valid else \"Invalid range\")",
        "hint": "This is a range check, not a complete date validator.",
        "walkthrough": [
          "Check the month bounds.",
          "Check day bounds separately.",
          "Combine the boolean checks."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "31,12 → Valid range",
          "0,1 or 1,13 → Invalid range"
        ]
      },
      {
        "title": "Valid IPv4 octet",
        "task": "Read one ASCII decimal octet containing one to three digits. Accept values from 0 to 255 (leading zeros are allowed for this exercise). Reject all other inputs.",
        "example": "\"256\" → Invalid; \"42\" → Valid",
        "solution": "raw = input(\"Octet: \")\nvalid = 1 <= len(raw) <= 3 and raw.isascii() and raw.isdecimal() and 0 <= int(raw) <= 255\nprint(\"Valid\" if valid else \"Invalid\")",
        "hint": "Use isascii() and isdecimal(), and check the length before int().",
        "walkthrough": [
          "Check the length and ASCII decimal characters first.",
          "Use short-circuit and so int() runs only for safe numeric text.",
          "Check the inclusive 0–255 range."
        ],
        "level": "Intermediate",
        "language": "python",
        "tests": [
          "0, 255, 007 → Valid",
          "256, -1, ², empty, 0000 → Invalid"
        ],
        "optional": false
      }
    ],
    "category": "core",
    "notes": [
      "Combine conditions with and, or, not; parenthesize mixed logic. Membership uses in / not in. Empty text and zero are falsy, but may be valid inputs.",
      "For early text validation, len(), lower(), isascii() and isdecimal() are useful string operations. isdigit() alone can accept some characters int() cannot parse.",
      "With A and B, B is only evaluated if A is truthy. Check text validity before converting it. In nested decisions, keep conditions small and readable.",
      "Separate invalid input from valid-but-unwanted input. A negative age is invalid, while an age of 15 is valid but may not meet an access rule."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Conditions.",
    "objective": "Combine rules without making your logic difficult to read.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "loops",
    "title": "Loops",
    "subtitle": "Repeat work with for, while, range, and counters.",
    "concept": "Use a for loop when iterating over a sequence or a range. Use while when repetition depends on a changing condition. The loop body is defined by indentation. Accumulators and counters help summarize many values.",
    "snippet": "total = 0\nfor number in range(1, 6):\n    total += number\nprint(total)  # 15",
    "takeaways": [
      "range(5) produces 0 through 4.",
      "A while loop needs a condition that eventually becomes false.",
      "Use += to accumulate values.",
      "Loops can iterate directly over strings and lists."
    ],
    "mistakes": "Never write a while loop without making progress toward termination.",
    "challenges": [
      {
        "title": "Count from one to N",
        "task": "Read a positive integer N and print every number from 1 through N.",
        "example": "N=4 → 1 2 3 4",
        "solution": "n = int(input(\"N: \"))\nfor i in range(1, n + 1):\n    print(i, end=\" \")",
        "hint": "The upper boundary of range() is excluded.",
        "walkthrough": [
          "Read N.",
          "Generate integers with range(1, n + 1).",
          "Print each number."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "1 → 1",
          "3 → 1 2 3"
        ]
      },
      {
        "title": "Sum of even numbers",
        "task": "Read N and calculate the sum of all even numbers from 1 to N.",
        "example": "N=10 → 30",
        "solution": "n = int(input(\"N: \"))\ntotal = 0\nfor i in range(2, n + 1, 2):\n    total += i\nprint(total)",
        "hint": "range() can step by two.",
        "walkthrough": [
          "Initialize total at zero.",
          "Iterate over even numbers only.",
          "Add each number to the total."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "1 → 0",
          "6 → 12"
        ]
      },
      {
        "title": "Multiplication table",
        "task": "Ask for an integer and print its multiplication table from 1 to 10.",
        "example": "N=3 → 3 × 1 = 3 ... 3 × 10 = 30",
        "solution": "n = int(input(\"N: \"))\nfor i in range(1, 11):\n    print(f\"{n} × {i} = {n * i}\")",
        "hint": "Repeat ten times with i in range(1, 11).",
        "walkthrough": [
          "Read the multiplicand.",
          "Use a loop for multipliers 1–10.",
          "Build formatted output for every line."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "0 → ten products of 0",
          "3 → last product 30"
        ]
      },
      {
        "title": "Factorial",
        "task": "Calculate N! for a non-negative integer. Remember 0! = 1.",
        "example": "N=5 → 120",
        "solution": "n = int(input(\"N: \"))\nresult = 1\nfor i in range(2, n + 1):\n    result *= i\nprint(result)",
        "hint": "Start the accumulator at 1 for multiplication.",
        "walkthrough": [
          "Initialize the product as one.",
          "Multiply by every integer from 2 through N.",
          "Print the product."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "0 → 1",
          "5 → 120"
        ]
      },
      {
        "title": "Digit counter",
        "task": "Read a non-negative integer and count its digits using a while loop, including zero as one digit.",
        "example": "N=5072 → 4",
        "solution": "n = int(input(\"Non-negative integer: \"))\ncount = 1 if n == 0 else 0\nwhile n > 0:\n    count += 1\n    n //= 10\nprint(count)",
        "hint": "Each // 10 removes the last digit.",
        "walkthrough": [
          "Handle zero as a special case.",
          "Remove one digit on every iteration.",
          "Count how many iterations happen."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "0 → 1",
          "1000 → 4"
        ]
      },
      {
        "title": "Number guessing loop",
        "task": "Keep reading guesses until the player guesses the fixed secret number 7; then print the attempt count.",
        "example": "Guesses: 2, 8, 7 → 3 attempts",
        "solution": "secret = 7\nattempts = 0\nwhile True:\n    guess = int(input(\"Guess: \"))\n    attempts += 1\n    if guess == secret:\n        break\nprint(f\"Solved in {attempts} attempts\")",
        "hint": "Use break when the player succeeds.",
        "walkthrough": [
          "Initialize an attempt counter.",
          "Repeat reading guesses.",
          "Increment for each attempt and break on a match."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": false,
        "tests": [
          "7 → 1 attempt",
          "3,5,7 → 3 attempts"
        ]
      }
    ],
    "category": "core",
    "notes": [
      "range(stop) starts at 0 and excludes stop; range(start, stop, step) customizes it. for repeats once for each item.",
      "while repeats while a condition stays true. Initialize state before the loop, update it inside, and ensure a stopping condition. while True with break is useful for menus.",
      "A counter counts items; an accumulator combines values. Start sums at 0 and products at 1. print(..., end=\" \") avoids a newline.",
      "Trace variables manually using a table of iteration, current item and running total. Try N=0 and N=1 where allowed."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Advanced conditions.",
    "objective": "Repeat work with for, while, range, and counters.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "advanced-loops",
    "title": "Advanced loops",
    "subtitle": "Work with nested loops, break, continue, and patterns.",
    "concept": "Nested loops help with grids and comparing pairs. break exits the closest loop, continue skips the remainder of the current iteration, and for/else can detect whether a loop finished without a break.",
    "snippet": "for row in range(1, 4):\n    for col in range(1, 4):\n        print(row * col, end=\" \")\n    print()",
    "takeaways": [
      "Understand the inner loop runs fully per outer iteration.",
      "break exits the nearest loop.",
      "continue skips to the next iteration.",
      "Nested loops can cost O(n²)."
    ],
    "mistakes": "Do not use unnecessary nested loops where a single traversal would work.",
    "challenges": [
      {
        "title": "Star triangle",
        "task": "Read N and print a right triangle of stars using nested loops.",
        "example": "N=3 → * / ** / *** (on separate lines)",
        "solution": "n = int(input(\"Rows: \"))\nfor row in range(1, n + 1):\n    for col in range(row):\n        print(\"*\", end=\"\")\n    print()",
        "hint": "The number of stars on each line is the row number.",
        "walkthrough": [
          "Use the outer loop for rows.",
          "Use the inner loop to print row stars.",
          "Add a newline after each row."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "1 → one star",
          "3 → rows of 1,2,3 stars"
        ]
      },
      {
        "title": "Skip multiples of three",
        "task": "Print numbers 1 through 20, excluding multiples of three.",
        "example": "1 2 4 5 7 ... 20",
        "solution": "for n in range(1, 21):\n    if n % 3 == 0:\n        continue\n    print(n, end=\" \")",
        "hint": "continue skips the current loop iteration.",
        "walkthrough": [
          "Iterate over the desired range.",
          "Check n % 3 == 0.",
          "Skip those numbers and print the rest."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "3,6,9,12,15,18 absent",
          "1 and 20 present"
        ]
      },
      {
        "title": "Grid coordinates",
        "task": "Print all ordered pairs (row, column) for a grid of R rows and C columns, counting from zero.",
        "example": "R=2, C=3 → (0,0) (0,1) (0,2) (1,0) (1,1) (1,2)",
        "solution": "rows = int(input(\"Rows: \"))\ncols = int(input(\"Columns: \"))\nfor r in range(rows):\n    for c in range(cols):\n        print((r, c), end=\" \")",
        "hint": "The inner loop represents columns.",
        "walkthrough": [
          "Loop across rows.",
          "Inside each row, loop over columns.",
          "Print each coordinate pair."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "1,2 → (0, 0) (0, 1)",
          "0,2 → no coordinates"
        ]
      },
      {
        "title": "Prime checker",
        "task": "Read an integer greater than 1 and determine whether it is prime by checking divisors up to its square root.",
        "example": "29 → Prime; 21 → Not prime",
        "solution": "n = int(input(\"N: \"))\nif n < 2:\n    print(\"Not prime\")\nelse:\n    prime = True\n    for divisor in range(2, int(n ** 0.5) + 1):\n        if n % divisor == 0:\n            prime = False\n            break\n    print(\"Prime\" if prime else \"Not prime\")",
        "hint": "Any composite integer has a divisor no larger than its square root.",
        "walkthrough": [
          "Reject values below two.",
          "Try divisors from two through sqrt(n).",
          "Break on an exact divisor."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": false,
        "tests": [
          "1 → Not prime; 2 → Prime",
          "49 → Not prime"
        ]
      },
      {
        "title": "Multiplication grid",
        "task": "Print a multiplication grid from 1 to N with each cell right-aligned to width 4.",
        "example": "N=3 → 1 2 3 / 2 4 6 / 3 6 9",
        "solution": "n = int(input(\"N: \"))\nfor i in range(1, n + 1):\n    for j in range(1, n + 1):\n        print(f\"{i * j:4}\", end=\"\")\n    print()",
        "hint": "Use f\"{value:4}\" for four-character alignment.",
        "walkthrough": [
          "Create outer and inner loops.",
          "Multiply their indexes.",
          "Print aligned cells and then a newline."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": false,
        "tests": [
          "1 → one cell, 1",
          "2 → rows 1 2 and 2 4"
        ]
      }
    ],
    "category": "core",
    "notes": [
      "Nested loops run the inner body for each outer iteration. A 3 × 4 grid runs its inner body 12 times.",
      "break exits the nearest loop; continue skips to its next iteration. A for/else block runs else only if the loop did not break.",
      "A string can be iterated one character at a time; range gives integers. Use an inner loop when you need to compare pairs.",
      "Avoid unnecessary nesting and test the stopping conditions. For a prime check, divisors up to the square root are enough."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Loops.",
    "objective": "Work with nested loops, break, continue, and patterns.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "lists",
    "title": "Lists & tuples",
    "subtitle": "Store multiple items, update them, slice them, and iterate over them.",
    "concept": "A list is a mutable, ordered collection. A tuple is an immutable, ordered collection. Learn indexes starting at zero, slices, append(), remove(), sorted(), membership, and comprehensions.",
    "snippet": "scores = [12, 16, 9]\nscores.append(18)\nprint(scores[0], scores[-1])\nprint(scores[1:3])\nfixed = (10, 20)",
    "takeaways": [
      "Lists can change; tuples cannot.",
      "Index -1 refers to the final element.",
      "Slices exclude the end index.",
      "sorted(items) returns a new list."
    ],
    "mistakes": "Do not modify a list as you iterate over it unless you carefully handle index changes.",
    "challenges": [
      {
        "title": "List statistics",
        "task": "Given a list of numbers, print sum, min, max and average. Print No data for an empty list. Change the list to test different inputs.",
        "example": "[10, 20, 30] → sum=60, min=10, max=30, average=20.0",
        "solution": "numbers = [10, 20, 30]\nif numbers:\n    print(\"sum=\", sum(numbers))\n    print(\"min=\", min(numbers))\n    print(\"max=\", max(numbers))\n    print(\"average=\", sum(numbers) / len(numbers))\nelse:\n    print(\"No data\")",
        "hint": "Check whether the list is empty before calculating.",
        "walkthrough": [
          "Start with a list of numbers.",
          "Use an if statement to guard empty input.",
          "Use sum, min, max and len to compute the summary."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "[] → No data",
          "[5] → sum, min, max and average equal 5"
        ],
        "optional": false
      },
      {
        "title": "Remove duplicates in order",
        "task": "Given a list, build a new list containing each distinct value once, preserving its first appearance.",
        "example": "[3,1,3,2,1] → [3,1,2]",
        "solution": "values = [3, 1, 3, 2, 1]\nunique = []\nfor value in values:\n    if value not in unique:\n        unique.append(value)\nprint(unique)",
        "hint": "Do not convert directly to set if you need to demonstrate stable ordering.",
        "walkthrough": [
          "Create an empty list.",
          "Iterate across the original values.",
          "Append only values not already present."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": false,
        "tests": [
          "[3,1,3] → [3,1]",
          "[] → []"
        ]
      },
      {
        "title": "Second largest distinct number",
        "task": "Given a list of integers, print the second largest distinct value or None if fewer than two distinct values exist. Do not use sets or define a function yet.",
        "example": "[4,9,9,2] → 4",
        "solution": "numbers = [4, 9, 9, 2]\ndistinct = []\nfor number in numbers:\n    if number not in distinct:\n        distinct.append(number)\ndistinct.sort(reverse=True)\nprint(distinct[1] if len(distinct) >= 2 else None)",
        "hint": "Build a unique list, sort descending and check its length.",
        "walkthrough": [
          "Remove duplicates with a loop.",
          "Sort the resulting list descending.",
          "Print the second item only if it exists."
        ],
        "level": "Intermediate",
        "language": "python",
        "tests": [
          "[9,9] → None",
          "[-3,-1,-2] → -2"
        ],
        "optional": false
      },
      {
        "title": "Rotate a list",
        "task": "Given a list items and a non-negative integer k, create a new list rotated right by k positions. Do not mutate the original. Handle an empty list.",
        "example": "[1,2,3,4], k=1 → [4,1,2,3]",
        "solution": "items = [1, 2, 3, 4]\nk = 1\nif items:\n    k %= len(items)\n    rotated = items[-k:] + items[:-k] if k else items[:]\nelse:\n    rotated = []\nprint(rotated)",
        "hint": "Use list slices, but handle an empty list and k=0.",
        "walkthrough": [
          "If the list is nonempty, normalize k using the length.",
          "Split it into the last k items and the remaining items.",
          "Join the tail before the head; copy the list when k is zero."
        ],
        "level": "Intermediate",
        "language": "python",
        "tests": [
          "[1,2,3,4], k=1 → [4,1,2,3]",
          "[], k=3 → []; k=0 leaves the order unchanged"
        ],
        "optional": false
      },
      {
        "title": "Matrix row totals",
        "task": "Given a 2D list, calculate the total of each row.",
        "example": "[[1,2],[3,4]] → [3,7]",
        "solution": "matrix = [[1, 2], [3, 4]]\nrow_totals = [sum(row) for row in matrix]\nprint(row_totals)",
        "hint": "A matrix is just a list of lists.",
        "walkthrough": [
          "Iterate over each row.",
          "Sum the row.",
          "Collect all sums in a new list."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "[[1,2],[],[3]] → [3,0,3]"
        ]
      },
      {
        "title": "Tuple unpacking",
        "task": "Given a nonempty list of (name, score) tuples, unpack each tuple and print its values. Find the top-scoring name with a loop.",
        "example": "[(\"Ava\", 12), (\"Noah\", 18)] → Noah",
        "solution": "records = [(\"Ava\", 12), (\"Noah\", 18)]\nfor name, score in records:\n    print(name, score)\nbest_name, best_score = records[0]\nfor name, score in records:\n    if score > best_score:\n        best_name, best_score = name, score\nprint(\"Top:\", best_name)",
        "hint": "Unpack each pair; keep track of the highest score.",
        "walkthrough": [
          "Unpack each tuple in the for loop.",
          "Initialize the best pair from the first record.",
          "Update it when a higher score is found."
        ],
        "level": "Intermediate",
        "language": "python",
        "tests": [
          "[ (\"A\", 5), (\"B\", 9) ] → Top: B",
          "One record → that record wins"
        ],
        "optional": false
      },
      {
        "title": "Copy or alias?",
        "task": "Create a list, an alias using =, and an independent shallow copy using copy(). Append through the alias. Print all three lists.",
        "example": "original and alias [1,2,3]; copy [1,2]",
        "solution": "original = [1, 2]\nalias = original\nindependent = original.copy()\nalias.append(3)\nprint(original, alias, independent)",
        "hint": "Assignment shares the same list; copy() makes a new outer list.",
        "walkthrough": [
          "Create the original.",
          "Assign an alias and create a copy.",
          "Mutate the alias and compare the results."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "Append 9 to independent; original must not change."
        ],
        "optional": false
      },
      {
        "title": "List comprehensions",
        "task": "Given integers, build a new list containing the squares of only positive numbers. Do not change the input.",
        "example": "[-2,0,3,4] → [9,16]",
        "solution": "numbers = [-2, 0, 3, 4]\nresult = [n ** 2 for n in numbers if n > 0]\nprint(result, numbers)",
        "hint": "Place the expression before for and the condition after it.",
        "walkthrough": [
          "Identify the filter.",
          "Transform each selected item.",
          "Verify the original remains unchanged."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "[] → []",
          "[-3,1] → [1]"
        ],
        "optional": false
      },
      {
        "title": "Pair names and scores",
        "task": "Use zip to pair equally long lists of names and scores. Print each record with a 1-based index using enumerate.",
        "example": "A, B and 10, 15 → 1 A 10; 2 B 15",
        "solution": "names = [\"A\", \"B\"]\nscores = [10, 15]\nfor index, (name, score) in enumerate(zip(names, scores), start=1):\n    print(index, name, score)",
        "hint": "zip pairs items; enumerate adds an index.",
        "walkthrough": [
          "Pair the lists.",
          "Enumerate the pairs.",
          "Unpack and print."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "Two empty lists → no records",
          "Unequal lengths truncate by default; explain why."
        ],
        "optional": false
      }
    ],
    "category": "core",
    "notes": [
      "Lists use [ ] and can change. Index 0 is the first item, -1 the last; slices exclude the stop index. append adds, extend adds multiple items, pop removes and returns an item, remove deletes the first matching value.",
      "Tuples use ( ) and cannot change their item references. Unpack pairs with name, score = record. A list can contain lists or tuples.",
      "Assignment aliases the same object. copy() and [:] make a shallow copy: nested mutable items remain shared. Immutable values such as strings and integers cannot be changed in place.",
      "List comprehensions follow [expression for item in iterable if condition]. Write the equivalent for loop first if unsure. sum, min, max and len help summarize; guard empty input for min, max and average.",
      "enumerate(items, start=1) supplies an index; zip(a,b) pairs items and stops at the shortest input by default. sorted returns a new list; list.sort modifies in place and returns None."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Advanced loops.",
    "objective": "Store multiple items, update them, slice them, and iterate over them.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "strings",
    "title": "Strings",
    "subtitle": "Search, slice, normalize, and process text safely.",
    "concept": "Strings are immutable sequences of characters. Use slicing, split(), join(), strip(), lower(), replace(), count(), and character methods. Loop through strings to solve real text-processing problems.",
    "snippet": "message = \"  Hello, Python!  \"\nclean = message.strip().lower()\nwords = clean.split()\nprint(\"-\".join(words))",
    "takeaways": [
      "Strings cannot be modified in place.",
      "strip() removes surrounding whitespace.",
      "split() turns a string into parts; join() connects them.",
      "Unicode characters are not always a single visible glyph."
    ],
    "mistakes": "Do not call .sort() on a string. Strings are immutable; use sorted() to obtain characters.",
    "challenges": [
      {
        "title": "Reverse text",
        "task": "Ask for a line of text and display its characters in reverse order.",
        "example": "\"python\" → \"nohtyp\"",
        "solution": "text = input(\"Text: \")\nprint(text[::-1])",
        "hint": "Use slicing with a negative step.",
        "walkthrough": [
          "Read the string.",
          "Slice the entire string with step -1.",
          "Print the reversed result."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "abc → cba",
          "empty → empty"
        ]
      },
      {
        "title": "Vowel counter",
        "task": "Count the number of English vowels (a,e,i,o,u) in a string, case-insensitively.",
        "example": "\"Education\" → 5",
        "solution": "text = input(\"Text: \").lower()\ncount = 0\nfor char in text:\n    if char in \"aeiou\":\n        count += 1\nprint(count)",
        "hint": "Normalize to lowercase first.",
        "walkthrough": [
          "Convert input to lowercase.",
          "Check each character against the vowel set.",
          "Increment or sum a count."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "Python → 1",
          "AEIOU → 5",
          "empty → 0"
        ],
        "optional": false
      },
      {
        "title": "Palindrome ignoring spaces",
        "task": "Test whether a string reads the same forward and backward, ignoring spaces and case.",
        "example": "\"Never odd or even\" → True",
        "solution": "text = input(\"Text: \")\nclean = \"\".join(text.lower().split())\nprint(clean == clean[::-1])",
        "hint": "Normalize the text before comparing it to its reverse.",
        "walkthrough": [
          "Convert to lowercase and remove whitespace.",
          "Reverse the normalized string.",
          "Compare the two versions."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "Never odd or even → True",
          "Python → False"
        ]
      },
      {
        "title": "Simple email check",
        "task": "Check whether a string has exactly one @, at least one dot after it, and nonempty text before and after the @. This is a learning exercise, not full email validation.",
        "example": "\"a@b.com\" → True; \"@b.com\" → False",
        "solution": "email = input(\"Email: \")\nparts = email.split(\"@\")\nvalid = (len(parts) == 2 and bool(parts[0]) and bool(parts[1])\n         and \".\" in parts[1] and not parts[1].startswith(\".\"))\nprint(valid)",
        "hint": "Use split(\"@\") and verify the resulting pieces.",
        "walkthrough": [
          "Require exactly one @.",
          "Require nonempty local and domain parts.",
          "Check that the domain contains a dot."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": false,
        "tests": [
          "a@b.com → True",
          "@b.com or a@b → False"
        ]
      }
    ],
    "category": "core",
    "notes": [
      "Strings are immutable sequences. Use indexing and slicing, including text[::-1] for reversal. A method returns a new string; assign the result if you need it.",
      "strip removes surrounding whitespace; lower changes case; replace substitutes text. split() makes a list of words; split(\",\") uses a specific separator; separator.join(parts) combines strings.",
      "Use startswith, endswith, count, find and membership for basic text tasks. find returns -1 if the text is missing.",
      "Validate assumptions: an empty string, repeated whitespace, punctuation and mixed case are all worth testing. A simplified email rule is not full email validation."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Lists & tuples.",
    "objective": "Search, slice, normalize, and process text safely.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "functions",
    "title": "Functions",
    "subtitle": "Package logic into reusable, testable units.",
    "concept": "Functions accept parameters and can return results. Use def, return, default arguments, keyword arguments, and docstrings. Keep one clear responsibility per function. Returning a value is different from printing it.",
    "snippet": "def calculate_total(price, qty=1):\n    \"\"\"Return the cost before tax.\"\"\"\n    return price * qty\n\nprint(calculate_total(12, qty=3))",
    "takeaways": [
      "return gives the result back to the caller.",
      "A function stops when return runs.",
      "Use defaults only for optional arguments.",
      "Prefer pure functions when practical."
    ],
    "mistakes": "Do not use a mutable list or dictionary as a default argument unless you deliberately want shared state.",
    "challenges": [
      {
        "title": "Reusable rectangle area",
        "task": "Define rectangle_area(width, height) that returns the area of the rectangle.",
        "example": "rectangle_area(4, 7) → 28",
        "solution": "def rectangle_area(width, height):\n    return width * height\n\nprint(rectangle_area(4, 7))",
        "hint": "The formula is width × height.",
        "walkthrough": [
          "Create a function with two parameters.",
          "Return the product instead of printing inside the function.",
          "Call it with sample arguments."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "rectangle_area(4,7) → 28",
          "rectangle_area(0,2) → 0"
        ]
      },
      {
        "title": "Safe average",
        "task": "Create average(numbers) that returns the arithmetic mean or None when the list is empty.",
        "example": "average([10,20,30]) → 20.0; average([]) → None",
        "solution": "def average(numbers):\n    if not numbers:\n        return None\n    return sum(numbers) / len(numbers)\n\nprint(average([10, 20, 30]))",
        "hint": "Handle the empty list before division.",
        "walkthrough": [
          "Check for an empty list.",
          "Use sum and len for a nonempty list.",
          "Return the result."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "[] → None",
          "[0,2] → 1.0"
        ]
      },
      {
        "title": "Prime function",
        "task": "Define is_prime(n) that returns a boolean and works for values below 2.",
        "example": "is_prime(17) → True; is_prime(1) → False",
        "solution": "def is_prime(n):\n    if n < 2:\n        return False\n    for divisor in range(2, int(n ** 0.5) + 1):\n        if n % divisor == 0:\n            return False\n    return True\n\nprint(is_prime(17))",
        "hint": "Return False early when finding a divisor.",
        "walkthrough": [
          "Handle values below two.",
          "Search for divisors only up to sqrt(n).",
          "Return True when none are found."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": false,
        "tests": [
          "is_prime(1) → False",
          "is_prime(2) → True; is_prime(49) → False"
        ]
      },
      {
        "title": "Flexible greeting",
        "task": "Write greet(name, prefix=\"Hello\") and return a greeting, supporting both positional and keyword arguments.",
        "example": "greet(\"Sam\") → \"Hello, Sam!\"; greet(\"Sam\",prefix=\"Hi\") → \"Hi, Sam!\"",
        "solution": "def greet(name, prefix=\"Hello\"):\n    return f\"{prefix}, {name}!\"\n\nprint(greet(\"Sam\"))\nprint(greet(\"Sam\", prefix=\"Hi\"))",
        "hint": "Give the optional parameter a default value.",
        "walkthrough": [
          "Place the required name first.",
          "Provide a default value for prefix.",
          "Return a formatted greeting."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "greet(\"Sam\") → Hello, Sam!",
          "greet(\"Sam\", \"Hi\") → Hi, Sam!"
        ]
      },
      {
        "title": "Function composition",
        "task": "Write normalize_name(text) that strips outside spaces, collapses repeated internal spaces, and title-cases words.",
        "example": "\"   mARY   jane \" → \"Mary Jane\"",
        "solution": "def normalize_name(text):\n    words = text.strip().split()\n    return \" \".join([word.capitalize() for word in words])\n\nprint(normalize_name(\"   mARY   jane \"))",
        "hint": "split() without an argument treats consecutive whitespace as one separator.",
        "walkthrough": [
          "Remove outside whitespace.",
          "Split into words and capitalize each one.",
          "Join with single spaces."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": false,
        "tests": [
          "\"   mARY   jane \" → Mary Jane",
          "\"   \" → empty string"
        ]
      },
      {
        "title": "Scope and return values",
        "task": "Write add_bonus(score, bonus=2) returning the new score. Use a local variable named result; verify the caller’s score stays unchanged.",
        "example": "score=10 → result=12, score=10",
        "solution": "def add_bonus(score, bonus=2):\n    result = score + bonus\n    return result\n\nscore = 10\nprint(add_bonus(score))\nprint(score)",
        "hint": "Return a value rather than changing a global.",
        "walkthrough": [
          "Accept parameters.",
          "Calculate in local scope.",
          "Compare the caller value with the result."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "add_bonus(10,5) → 15",
          "add_bonus(0) → 2"
        ],
        "optional": false
      },
      {
        "title": "Factorial with recursion",
        "task": "For a non-negative integer n, write a recursive factorial function. Assume valid input for this optional exercise.",
        "example": "factorial(5) → 120",
        "solution": "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))",
        "hint": "Every recursive function needs a base case.",
        "walkthrough": [
          "Assume n is a non-negative integer.",
          "Return one for n=0 or n=1.",
          "Reduce the problem to factorial(n-1)."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": true,
        "tests": [
          "0 → 1; 1 → 1; 5 → 120"
        ]
      },
      {
        "title": "Run-length encoding",
        "task": "Compress consecutive repeated characters as a character followed by its count.",
        "example": "\"aaabbc\" → \"a3b2c1\"",
        "solution": "def compress(text):\n    if not text:\n        return \"\"\n    result = []\n    count = 1\n    for i in range(1, len(text) + 1):\n        if i < len(text) and text[i] == text[i - 1]:\n            count += 1\n        else:\n            result.append(text[i - 1] + str(count))\n            count = 1\n    return \"\".join(result)\n\nprint(compress(\"aaabbc\"))",
        "hint": "Track the current run; flush it when the next character is different.",
        "walkthrough": [
          "Handle an empty string.",
          "Count consecutive identical characters.",
          "Add each completed run to the result."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": true,
        "tests": [
          "Reproduce the example above.",
          "Try another valid input; predict the result before running."
        ]
      }
    ],
    "category": "core",
    "notes": [
      "def defines a function; calling it executes its body. Parameters are names in the definition, arguments are values supplied at the call. return sends a result to the caller and stops execution. Without return, Python returns None.",
      "Function local variables are not visible outside the function. Prefer passing values in and returning results instead of using global. Mutating a passed list can affect the caller; rebinding a local name does not.",
      "Use defaults and keyword arguments to make calls readable. Never use a mutable list or dict as a default unless you intentionally share it; use None then create a new list.",
      "Break problems into functions with one responsibility. Use a docstring for behavior and examples for expected inputs. A function that returns data is easier to test than one that only prints.",
      "Recursion is optional: a base case stops the function from calling itself forever. A loop is often simpler."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Strings.",
    "objective": "Package logic into reusable, testable units.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "dictionaries",
    "title": "Dictionaries & sets",
    "subtitle": "Model structured data and look up values efficiently.",
    "concept": "Dictionaries map keys to values, making them useful for records, frequency counters, and indexes. Sets hold distinct hashable values. Learn get(), items(), keys(), values(), update(), and dictionary/set comprehensions.",
    "snippet": "person = {\"name\": \"Noah\", \"score\": 18}\nprint(person.get(\"city\", \"Unknown\"))\nfor key, value in person.items():\n    print(key, value)\nunique = set([1, 1, 2])",
    "takeaways": [
      "Keys must be hashable; values may be any type.",
      "get() avoids KeyError for missing keys.",
      "Sets eliminate duplicates and support membership tests.",
      "Dictionary iteration normally yields keys."
    ],
    "mistakes": "Do not index into a set or assume dictionary order gives you a sorted order.",
    "challenges": [
      {
        "title": "Student record",
        "task": "Create a dictionary with name, age, and grade. Update the grade and print a formatted summary.",
        "example": "Alex, age 20, grade 17 → \"Alex (20): 17\"",
        "solution": "student = {\"name\": \"Alex\", \"age\": 20, \"grade\": 14}\nstudent[\"grade\"] = 17\nprint(f\"{student['name']} ({student['age']}): {student['grade']}\")",
        "hint": "Use student[\"grade\"] = new_value.",
        "walkthrough": [
          "Create a record with three keys.",
          "Reassign the grade key.",
          "Format the updated dictionary fields."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "grade updates to 17; name and age unchanged"
        ]
      },
      {
        "title": "Frequency counter",
        "task": "Define count_values(items), which returns a dictionary of frequencies.",
        "example": "[\"a\",\"b\",\"a\"] → {'a': 2, 'b': 1}",
        "solution": "def count_values(items):\n    counts = {}\n    for item in items:\n        counts[item] = counts.get(item, 0) + 1\n    return counts\n\nprint(count_values([\"a\", \"b\", \"a\"]))",
        "hint": "Use dict.get(key, 0) for a missing key.",
        "walkthrough": [
          "Start with an empty dictionary.",
          "Increase each item’s count.",
          "Return the frequency dictionary."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "[] → {}",
          "[\"a\",\"a\",\"b\"] → {\"a\":2,\"b\":1}"
        ]
      },
      {
        "title": "Inventory changes",
        "task": "Maintain a product dictionary mapping names to quantities. Add stock for an existing item and insert a new item.",
        "example": "{\"pen\": 3} + 2 pens + 5 notebooks → {\"pen\": 5, \"notebook\": 5}",
        "solution": "inventory = {\"pen\": 3}\ninventory[\"pen\"] = inventory.get(\"pen\", 0) + 2\ninventory[\"notebook\"] = inventory.get(\"notebook\", 0) + 5\nprint(inventory)",
        "hint": "Use get() to support existing and new products.",
        "walkthrough": [
          "Retrieve the old quantity or zero.",
          "Add incoming stock.",
          "Repeat for the new product."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "pen becomes 5, notebook becomes 5"
        ]
      },
      {
        "title": "Shared interests",
        "task": "Given two sets of interests, calculate their intersection, union, and differences.",
        "example": "{\"python\",\"web\"} & {\"python\",\"data\"} → {\"python\"}",
        "solution": "a = {\"python\", \"web\"}\nb = {\"python\", \"data\"}\nprint(\"Shared:\", a & b)\nprint(\"All:\", a | b)\nprint(\"Only A:\", a - b)",
        "hint": "Use &, | and - for set operations.",
        "walkthrough": [
          "Create two sets.",
          "Use intersection to find overlap.",
          "Use union and difference for the other queries."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "intersection contains only python",
          "union contains python, web, data (order may vary)"
        ]
      },
      {
        "title": "Group scores by student",
        "task": "Given a list of (student, score) pairs, create a dictionary mapping each student to all of their scores.",
        "example": "[(\"A\",12),(\"B\",15),(\"A\",18)] → {'A':[12,18], 'B':[15]}",
        "solution": "records = [(\"A\", 12), (\"B\", 15), (\"A\", 18)]\ngroups = {}\nfor name, score in records:\n    groups.setdefault(name, []).append(score)\nprint(groups)",
        "hint": "setdefault(name, []) can create a new list for a new key.",
        "walkthrough": [
          "Initialize an empty dictionary.",
          "Create a list for each new student.",
          "Append the score to that student’s list."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": false,
        "tests": [
          "A → [12,18], B → [15]",
          "empty records → {}"
        ]
      },
      {
        "title": "Top-selling product",
        "task": "Given a mapping from product names to sales counts, return the name with the highest count. Return None when the mapping is empty.",
        "example": "{\"pen\": 8, \"book\": 13} → \"book\"",
        "solution": "def best_seller(sales):\n    if not sales:\n        return None\n    return max(sales, key=sales.get)\n\nprint(best_seller({\"pen\": 8, \"book\": 13}))",
        "hint": "The key argument of max controls what is compared.",
        "walkthrough": [
          "Handle an empty mapping.",
          "Use max over dictionary keys.",
          "Compare values using sales.get."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": false,
        "tests": [
          "{} → None",
          "{\"pen\":8,\"book\":13} → book"
        ]
      },
      {
        "title": "First repeated character",
        "task": "Find the first character that appears twice while reading a string from left to right. Print None if no repeat exists.",
        "example": "\"abcbad\" → b",
        "solution": "text = input(\"Text: \")\nseen = set()\nfor char in text:\n    if char in seen:\n        print(char)\n        break\n    seen.add(char)\nelse:\n    print(\"None\")",
        "hint": "Maintain a set of already-seen characters.",
        "walkthrough": [
          "Create an empty set.",
          "On each character, check whether it was already seen.",
          "Break on the first repeat; for/else handles no repeats."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": false,
        "tests": [
          "abca → a",
          "abc or empty → None"
        ]
      },
      {
        "title": "Word frequency",
        "task": "Count how many times each word appears in a sentence, ignoring case. Print the resulting dictionary.",
        "example": "\"Red blue red\" → {'red': 2, 'blue': 1}",
        "solution": "sentence = input(\"Sentence: \").lower()\ncounts = {}\nfor word in sentence.split():\n    counts[word] = counts.get(word, 0) + 1\nprint(counts)",
        "hint": "A dictionary can store one counter per distinct word.",
        "walkthrough": [
          "Split normalized text into words.",
          "Increment a dictionary entry per word.",
          "Print the mapping."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": false,
        "tests": [
          "\"A a b\" → {\"a\":2,\"b\":1}",
          "empty → {}"
        ]
      },
      {
        "title": "Nested records",
        "task": "Given a list of student dictionaries containing a list of grades, print the name and average of each student. Use No grades for an empty list.",
        "example": "A: 15.0; B: No grades",
        "solution": "students = [{\"name\": \"A\", \"grades\": [10, 20]}, {\"name\": \"B\", \"grades\": []}]\nfor student in students:\n    grades = student[\"grades\"]\n    average = sum(grades) / len(grades) if grades else \"No grades\"\n    print(student[\"name\"], average)",
        "hint": "Access the list inside each dictionary.",
        "walkthrough": [
          "Loop over records.",
          "Get the nested list.",
          "Guard empty grades before averaging."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "No students → no output",
          "One grade of 0 → average 0.0"
        ],
        "optional": false
      },
      {
        "title": "Dictionary comprehension",
        "task": "Convert a list of names to a dictionary mapping each name to its length.",
        "example": "[\"Ava\",\"Noah\"] → {\"Ava\":3,\"Noah\":4}",
        "solution": "names = [\"Ava\", \"Noah\"]\nlengths = {name: len(name) for name in names}\nprint(lengths)",
        "hint": "Use {key: value for item in iterable}.",
        "walkthrough": [
          "Choose keys.",
          "Compute values.",
          "Build the dictionary."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "[] → {}",
          "Repeated names become a single key."
        ],
        "optional": false
      },
      {
        "title": "Function arguments",
        "task": "Write total(*prices, discount=0) that sums any number of prices and applies a fractional discount. Then write describe(**fields) that prints named fields. Assume valid discounts.",
        "example": "total(10,20,discount=0.1) → 27.0",
        "solution": "def total(*prices, discount=0):\n    return sum(prices) * (1 - discount)\n\ndef describe(**fields):\n    for key, value in fields.items():\n        print(key, value)\n\nprint(total(10, 20, discount=0.1))\ndescribe(name=\"Ava\", age=20)",
        "hint": "*args collects positional arguments; **kwargs collects keyword arguments.",
        "walkthrough": [
          "Collect arbitrary positional values.",
          "Apply the keyword-only discount.",
          "Collect named values in a dictionary."
        ],
        "level": "Intermediate",
        "language": "python",
        "tests": [
          "total() → 0",
          "total(5,discount=0) → 5"
        ],
        "optional": true
      }
    ],
    "category": "core",
    "notes": [
      "A dictionary maps unique keys to values. Use record[\"name\"] when a key must exist, get(\"name\", default) when it may be absent, and items() to loop over key/value pairs.",
      "Assign to add or update a key; del or pop removes it. Dictionaries preserve insertion order. setdefault(key, []) is useful when grouping items.",
      "Sets hold distinct hashable items, have no positional index, and support union |, intersection & and difference -. Use set() for an empty set, not {}.",
      "Nested records can be lists of dictionaries with lists inside. Use clear names and avoid mutating a dictionary while iterating over its keys. Dict comprehensions use {key: value for item in iterable}.",
      "Optional: *args collects extra positional arguments in a tuple; **kwargs collects extra keyword arguments in a dictionary."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Functions.",
    "objective": "Model structured data and look up values efficiently.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "iteration-tools",
    "title": "Iteration tools",
    "subtitle": "Use Python’s built-in tools for transforming and filtering values.",
    "concept": "A function can be passed as an argument. map and filter return iterators, which produce values when consumed. Comprehensions are often clearer. Use any and all for boolean checks and generator expressions for streaming values.",
    "snippet": "values = [1, 2, 3, 4]\nsquares = list(map(lambda n: n * n, values))\nevens = list(filter(lambda n: n % 2 == 0, values))\nprint(squares, evens)\nprint(any(n > 3 for n in values))",
    "takeaways": [
      "lambda is a one-expression function.",
      "map transforms; filter selects.",
      "any([]) is False; all([]) is True.",
      "An iterator is consumed as you loop over it."
    ],
    "mistakes": "Do not assume a map/filter object is a list or can be reused after consuming it.",
    "notes": [
      "lambda n: n * n is equivalent to a small function returning n * n. Prefer def for multi-step logic.",
      "map(function, iterable) calls the function on each item. filter(predicate, iterable) retains items for which the predicate is truthy. Use list() if you need all results immediately.",
      "A generator expression uses parentheses, e.g. (n*n for n in values). It computes items lazily. A generator function uses yield and resumes where it stopped. Generators are optional for this path."
    ],
    "challenges": [
      {
        "title": "Map and filter",
        "task": "Given a list of integers, double every number using map and select only even numbers using filter. Convert the results to lists.",
        "example": "[1,2,3] → [2,4,6] and [2]",
        "solution": "values = [1, 2, 3]\nprint(list(map(lambda n: n * 2, values)))\nprint(list(filter(lambda n: n % 2 == 0, values)))",
        "hint": "Use lambda for the transform and predicate.",
        "walkthrough": [
          "Define the transform.",
          "Define the selection rule.",
          "Convert both iterators to lists."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "[] → [] and []",
          "[-2,3] → [-4,6] and [-2]"
        ],
        "optional": false
      },
      {
        "title": "Any and all",
        "task": "For a list of grades, check whether any grade is below 10 and whether all grades are valid (0–20).",
        "example": "[8,15,22] → True, False",
        "solution": "grades = [8, 15, 22]\nprint(any(g < 10 for g in grades))\nprint(all(0 <= g <= 20 for g in grades))",
        "hint": "Use generator expressions with any and all.",
        "walkthrough": [
          "Write the two conditions.",
          "Evaluate any and all.",
          "Check the empty-list behavior."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "[] → False, True",
          "[10,20] → False, True"
        ],
        "optional": false
      },
      {
        "title": "Lazy countdown",
        "task": "Write a generator countdown(n) that yields integers from n down to 1.",
        "example": "3 → [3,2,1]",
        "solution": "def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nprint(list(countdown(3)))",
        "hint": "yield pauses and returns a value without ending the generator.",
        "walkthrough": [
          "Start at n.",
          "Yield the current number.",
          "Decrease until zero."
        ],
        "level": "Intermediate",
        "language": "python",
        "tests": [
          "0 → []",
          "1 → [1]"
        ],
        "optional": true
      }
    ],
    "category": "core",
    "prerequisites": "Complete the required exercises from earlier stages, especially Dictionaries & sets.",
    "objective": "Use Python’s built-in tools for transforming and filtering values.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "search-sort",
    "title": "Searching & sorting",
    "subtitle": "Find, order, and reason about collections.",
    "concept": "Searching is about locating a value; sorting puts values in order. Linear search works on arbitrary data. Binary search requires sorted input and repeatedly halves the remaining interval. Learn sorted(), list.sort(), key=, and basic complexity.",
    "snippet": "names = [\"Kai\", \"Ava\", \"Mia\"]\nprint(sorted(names))\nprint(sorted(names, key=len))\nprint(\"Ava\" in names)",
    "takeaways": [
      "Linear search usually costs O(n).",
      "Binary search costs O(log n) on sorted input.",
      "sorted() returns a new list; sort() changes the existing list.",
      "A key function controls sort criteria."
    ],
    "mistakes": "Binary search on an unsorted list is not correct.",
    "challenges": [
      {
        "title": "Linear search index",
        "task": "Implement linear_search(items, target) that returns the first matching index or -1.",
        "example": "linear_search([4,7,4],4) → 0",
        "solution": "def linear_search(items, target):\n    for index, item in enumerate(items):\n        if item == target:\n            return index\n    return -1\n\nprint(linear_search([4, 7, 4], 4))",
        "hint": "enumerate() gives indexes without a manual counter.",
        "walkthrough": [
          "Iterate over indexes and values.",
          "Return immediately when you find a match.",
          "Return -1 after the loop when nothing matches."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "[4,7,4],4 → 0",
          "[],4 → -1"
        ]
      },
      {
        "title": "Sort people by age",
        "task": "Given a list of dictionaries with name and age, return a new list sorted by age ascending.",
        "example": "[{name:\"A\", age:30}, {name:\"B\", age:20}] → B then A",
        "solution": "people = [{\"name\": \"A\", \"age\": 30}, {\"name\": \"B\", \"age\": 20}]\nordered = sorted(people, key=lambda p: p[\"age\"])\nprint(ordered)",
        "hint": "Use sorted(..., key=lambda person: person[\"age\"]).",
        "walkthrough": [
          "Keep the original list unchanged.",
          "Use a key that extracts age.",
          "Print the ordered list."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "ages 30,20 → 20,30",
          "original order unchanged"
        ]
      },
      {
        "title": "Sort with multiple keys",
        "task": "Sort records by score descending, then name ascending for ties. Keep the original unchanged.",
        "example": "B:90, A:90, C:80 → A, B, C",
        "solution": "records = [{\"name\": \"B\", \"score\": 90}, {\"name\": \"A\", \"score\": 90}, {\"name\": \"C\", \"score\": 80}]\nordered = sorted(records, key=lambda r: (-r[\"score\"], r[\"name\"]))\nprint([r[\"name\"] for r in ordered])",
        "hint": "A tuple key is compared left to right.",
        "walkthrough": [
          "Use a negative score to reverse its order.",
          "Use the name as the secondary key.",
          "Use sorted to create a new list."
        ],
        "level": "Intermediate",
        "language": "python",
        "tests": [
          "Equal scores → alphabetical name order",
          "Empty records → []"
        ],
        "optional": false
      },
      {
        "title": "Binary search",
        "task": "Implement binary_search(sorted_items, target). Return its index, or -1 if missing.",
        "example": "binary_search([2,5,8,11],8) → 2",
        "solution": "def binary_search(items, target):\n    left, right = 0, len(items) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if items[mid] == target:\n            return mid\n        if items[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n\nprint(binary_search([2, 5, 8, 11], 8))",
        "hint": "Compare the middle element and discard half the interval.",
        "walkthrough": [
          "Track left and right indexes.",
          "Inspect the middle element.",
          "Move one boundary until found or the interval is empty."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": true,
        "tests": [
          "Reproduce the example above.",
          "Try another valid input; predict the result before running."
        ]
      },
      {
        "title": "Find first occurrence",
        "task": "In a sorted list with duplicates, return the first index containing target, or -1.",
        "example": "[1,2,2,2,5], target=2 → 1",
        "solution": "def first_occurrence(items, target):\n    left, right = 0, len(items) - 1\n    answer = -1\n    while left <= right:\n        mid = (left + right) // 2\n        if items[mid] >= target:\n            if items[mid] == target:\n                answer = mid\n            right = mid - 1\n        else:\n            left = mid + 1\n    return answer\n\nprint(first_occurrence([1, 2, 2, 2, 5], 2))",
        "hint": "Save a match but keep searching left.",
        "walkthrough": [
          "Use binary search boundaries.",
          "Remember matching indexes instead of exiting.",
          "Continue into the left half to find the first one."
        ],
        "level": "Advanced",
        "language": "python",
        "optional": true,
        "tests": [
          "Reproduce the example above.",
          "Try another valid input; predict the result before running."
        ]
      },
      {
        "title": "Selection sort",
        "task": "Implement selection_sort(numbers) without built-in sorting. Return a new sorted list.",
        "example": "[5,2,4] → [2,4,5]",
        "solution": "def selection_sort(numbers):\n    result = numbers[:] \n    for i in range(len(result)):\n        smallest = i\n        for j in range(i + 1, len(result)):\n            if result[j] < result[smallest]:\n                smallest = j\n        result[i], result[smallest] = result[smallest], result[i]\n    return result\n\nprint(selection_sort([5, 2, 4]))",
        "hint": "Place the smallest remaining value at each position.",
        "walkthrough": [
          "Copy the input list.",
          "Search for the smallest element in the remaining suffix.",
          "Swap it into the current position."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": true,
        "tests": [
          "Reproduce the example above.",
          "Try another valid input; predict the result before running."
        ]
      },
      {
        "title": "Two-sum lookup",
        "task": "Given integers and target, return the two indexes whose values add to target, or None. Use a dictionary for efficient lookup.",
        "example": "[2,7,11,15], target 9 → (0,1)",
        "solution": "def two_sum(numbers, target):\n    seen = {}\n    for i, value in enumerate(numbers):\n        complement = target - value\n        if complement in seen:\n            return (seen[complement], i)\n        seen[value] = i\n    return None\n\nprint(two_sum([2, 7, 11, 15], 9))",
        "hint": "For each value, look for target - value in previously-seen numbers.",
        "walkthrough": [
          "Keep a dictionary of number to index.",
          "Check the required complement.",
          "Store the current number if there was no match."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": true,
        "tests": [
          "Reproduce the example above.",
          "Try another valid input; predict the result before running."
        ]
      }
    ],
    "category": "core",
    "notes": [
      "Linear search checks items one by one and works on unsorted input (O(n)). Use enumerate if you need the index; return a documented sentinel such as -1 for not found.",
      "sorted(items, key=...) returns a new list; list.sort() changes the existing list. A key function extracts the value to compare. lambda item: item[\"age\"] is a short function.",
      "A tuple key sorts by its first part, then the next part when equal. reverse=True reverses the overall order.",
      "Optional algorithms: binary search halves a sorted range (O(log n)); selection sort repeatedly selects the smallest remaining item (O(n²)); hash lookup can avoid repeated scans. You do not need these optional algorithms to start the final project."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Iteration tools.",
    "objective": "Find, order, and reason about collections.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "exceptions",
    "title": "Exceptions & debugging",
    "subtitle": "Diagnose tracebacks and handle expected failures.",
    "concept": "Exceptions describe failures that occur during execution. Read tracebacks bottom-up to locate the problem. Catch specific exception types, use else/finally when useful, and raise meaningful errors for invalid inputs.",
    "snippet": "try:\n    age = int(input(\"Age: \"))\nexcept ValueError:\n    print(\"Please enter a number\")\nelse:\n    print(f\"Age: {age}\")",
    "takeaways": [
      "Read the error type, message and failing line.",
      "Catch specific expected errors such as ValueError.",
      "Use raise to reject invalid arguments.",
      "Trace values with a debugger."
    ],
    "mistakes": "Avoid bare except: because it can hide bugs and interrupt signals.",
    "challenges": [
      {
        "title": "Safe integer reader",
        "task": "Write read_integer() that retries until the user enters a valid integer.",
        "example": "Input: abc, 12 → 12",
        "solution": "def read_integer():\n    while True:\n        try:\n            return int(input(\"Integer: \"))\n        except ValueError:\n            print(\"Invalid input, try again\")\n\nprint(read_integer())",
        "hint": "Use a while True loop with try/except.",
        "walkthrough": [
          "Repeat until conversion succeeds.",
          "Catch ValueError for invalid text.",
          "Return from inside try once valid."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "abc then 12 → retry then 12",
          "0 → 0"
        ]
      },
      {
        "title": "Safe division function",
        "task": "Write divide(a, b) that raises ValueError with a helpful message when b equals zero.",
        "example": "divide(10,0) → ValueError",
        "solution": "def divide(a, b):\n    if b == 0:\n        raise ValueError(\"Denominator cannot be zero\")\n    return a / b",
        "hint": "Raise an exception rather than returning an invented numerical answer.",
        "walkthrough": [
          "Check the denominator.",
          "Raise a specific error for the invalid case.",
          "Return the quotient otherwise."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "divide(10,2) → 5.0",
          "divide(10,0) raises ValueError"
        ]
      },
      {
        "title": "Debug a broken average",
        "task": "A function divides sum(numbers) by len(numbers), but crashes on an empty list. Fix it and add three asserts.",
        "example": "average([]) → None",
        "solution": "def average(numbers):\n    if not numbers:\n        return None\n    return sum(numbers) / len(numbers)\n\nassert average([]) is None\nassert average([5]) == 5\nassert average([2, 4]) == 3",
        "hint": "Check edge cases before arithmetic.",
        "walkthrough": [
          "Identify the ZeroDivisionError caused by len([]).",
          "Handle empty input explicitly.",
          "Add tests for zero, one, and multiple items."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "All three provided assertions pass."
        ]
      },
      {
        "title": "Debug with breakpoints",
        "task": "Copy this broken program into VS Code and set a breakpoint inside the loop:\nnumbers = [3, 5, 7]\ntotal = 0\nfor number in numbers:\n    total =+ number\nprint(total)\nInspect total at each iteration, fix the bug and explain it.",
        "example": "Bug: total =+ number (not +=)",
        "solution": "numbers = [3, 5, 7]\ntotal = 0\nfor number in numbers:\n    total += number  # fixed: accumulate, do not reassign +number\nprint(total)  # 15",
        "hint": "Set a breakpoint inside the loop and inspect total after each iteration.",
        "walkthrough": [
          "Run with a breakpoint at the assignment.",
          "Notice =+ assigns the positive number rather than adding it.",
          "Replace with += and rerun the check."
        ],
        "level": "Intermediate",
        "language": "python",
        "tests": [
          "[3,5,7] → 15",
          "[] → 0"
        ],
        "optional": false
      }
    ],
    "category": "extended",
    "notes": [
      "Read traceback from the bottom upward: error type and message, then file and line. Reproduce the error with the smallest input you can.",
      "try runs risky code; except ValueError handles bad conversion; else runs on success; finally runs even when an exception occurs. Catch the specific errors you expect, not every exception.",
      "raise ValueError(\"message\") deliberately signals invalid arguments. Do not catch and ignore all errors; unexpected bugs should remain visible.",
      "Use VS Code breakpoints, Step Over and the Variables panel to trace logic. Keep input validation separate from computation."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Searching & sorting.",
    "objective": "Diagnose tracebacks and handle expected failures.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "modules-env",
    "title": "Modules & environments",
    "subtitle": "Set up real Python projects in VS Code.",
    "concept": "Modules are reusable .py files. A virtual environment isolates project dependencies. Use python -m venv .venv, activate it, select the interpreter in VS Code, and install packages with python -m pip. Organize bigger projects into modules and packages.",
    "snippet": "# Python example (in main.py)\nimport math\nprint(math.sqrt(25))\n\n# Terminal commands (do not put these in .py files):\n# python -m venv .venv\n# python -m pip --version",
    "takeaways": [
      "Install Python separately from Node.js.",
      "Create one virtual environment per project.",
      "Keep .venv out of Git.",
      "The if __name__ == \"__main__\" guard controls scripts."
    ],
    "mistakes": "Do not install dependencies into the wrong interpreter. Check python --version and python -m pip --version.",
    "challenges": [
      {
        "title": "Build a reusable module",
        "task": "Create math_tools.py with add(a,b) and multiply(a,b), then import and use them in main.py.",
        "example": "main.py → 5 and 12",
        "solution": "# math_tools.py\ndef add(a, b):\n    return a + b\n\ndef multiply(a, b):\n    return a * b\n\n# main.py (separate file)\nfrom math_tools import add, multiply\nprint(add(2, 3))\nprint(multiply(3, 4))",
        "hint": "Both files should be in the same project directory.",
        "walkthrough": [
          "Create the math_tools.py module.",
          "Define and return values from two functions.",
          "Import from it in main.py and run main.py."
        ],
        "level": "Beginner",
        "language": "multifile",
        "optional": false,
        "tests": [
          "Create math_tools.py and main.py separately; running main.py prints 5 and 12."
        ]
      },
      {
        "title": "Create a virtual environment",
        "task": "In VS Code, make a project folder, create .venv, activate it, and confirm which Python executable runs.",
        "example": "python -m venv .venv",
        "solution": "# Linux/macOS terminal\npython -m venv .venv\nsource .venv/bin/activate\npython -c \"import sys; print(sys.executable)\"\n\n# Windows PowerShell activation:\n# .venv\\Scripts\\Activate.ps1",
        "hint": "Select the .venv interpreter in VS Code with Python: Select Interpreter.",
        "walkthrough": [
          "Open the project in VS Code.",
          "Create and activate .venv in its terminal.",
          "Print sys.executable to verify the active interpreter."
        ],
        "level": "Beginner",
        "language": "terminal",
        "optional": false,
        "tests": [
          "Verify the command succeeds and inspect the stated output."
        ]
      },
      {
        "title": "Main entry point",
        "task": "Write a main() function and use the __name__ guard so importing the module does not execute the program.",
        "example": "Running file → Ready; importing file → no output",
        "solution": "def main():\n    print(\"Ready\")\n\nif __name__ == \"__main__\":\n    main()",
        "hint": "Compare __name__ to the string \"__main__\".",
        "walkthrough": [
          "Define the main function.",
          "Call it only inside the guard.",
          "Test running and importing the file."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "Reproduce the example above.",
          "Try another valid input; predict the result before running."
        ]
      },
      {
        "title": "Folder organization",
        "task": "Build app.py, utils/text.py, utils/__init__.py and tests/test_text.py. Import a simple normalize_text function from utils.text.",
        "example": "from utils.text import normalize_text",
        "solution": "# utils/text.py\ndef normalize_text(value):\n    return \" \".join(value.lower().split())\n\n# app.py\nfrom utils.text import normalize_text\nprint(normalize_text(\"  HELLO   WORLD \"))\n\n# tests/test_text.py\nfrom utils.text import normalize_text\ndef test_normalize():\n    assert normalize_text(\"  A  B  \") == \"a b\"",
        "hint": "The example uses multiple files; create each file separately.",
        "walkthrough": [
          "Create the package directory and files.",
          "Define a helper inside utils/text.py.",
          "Import it into app.py and write a test."
        ],
        "level": "Intermediate",
        "language": "multifile",
        "optional": false,
        "tests": [
          "Create the labeled files and an empty utils/__init__.py; running app.py prints hello world.",
          "Run the test function manually or use pytest if installed."
        ]
      },
      {
        "title": "Install and record a package",
        "task": "Inside a venv, install requests and record project dependencies in requirements.txt.",
        "example": "python -m pip install requests",
        "solution": "# Terminal commands (not Python code)\npython -m pip install requests\npython -m pip freeze > requirements.txt\npython -m pip show requests",
        "hint": "Always invoke pip through the intended Python interpreter.",
        "walkthrough": [
          "Activate the project environment.",
          "Install requests using python -m pip.",
          "Freeze installed packages for reproducibility."
        ],
        "level": "Beginner",
        "language": "terminal",
        "optional": true,
        "tests": [
          "Verify the command succeeds and inspect the stated output."
        ]
      }
    ],
    "category": "extended",
    "notes": [
      "A module is a .py file. import math makes math.sqrt available; from math import sqrt imports the name. Python includes a standard library (math, statistics, json, csv, pathlib).",
      "A virtual environment isolates installed dependencies. Create it with python -m venv .venv; on Linux/macOS run source .venv/bin/activate; on Windows PowerShell use .venv\\Scripts\\Activate.ps1. If activation is blocked, select the venv interpreter in VS Code or run its executable directly.",
      "Install packages with python -m pip install PACKAGE; record them using python -m pip freeze > requirements.txt in an isolated environment. Reinstall with python -m pip install -r requirements.txt. Package installation is optional and needs internet.",
      "Use if __name__ == \"__main__\": main() to prevent CLI code from running on import. Separate files by responsibility and never commit .venv or __pycache__."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Exceptions & debugging.",
    "objective": "Set up real Python projects in VS Code.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "files-json",
    "title": "Files & JSON",
    "subtitle": "Persist information between runs with local files.",
    "concept": "The with statement safely closes files. Read text with encoding=\"utf-8\", write with mode=\"w\", and append with mode=\"a\". Use json.dump/load for JSON files. Paths are resolved relative to the working directory unless explicitly absolute.",
    "snippet": "from pathlib import Path\nimport json\npath = Path(\"notes.json\")\npath.write_text(json.dumps({\"done\": True}), encoding=\"utf-8\")\nprint(json.loads(path.read_text(encoding=\"utf-8\")))",
    "takeaways": [
      "Use with open(...) to manage file handles.",
      "mode=\"w\" overwrites existing file content.",
      "JSON supports objects, arrays, strings, numbers, booleans, and null.",
      "The pathlib module provides convenient path utilities."
    ],
    "mistakes": "Do not open important files with w until you understand that it replaces their contents.",
    "challenges": [
      {
        "title": "Daily notes",
        "task": "Create a notes.txt file, write three lines, then read and print the entire file.",
        "example": "File content: Study / Practice / Review",
        "solution": "from pathlib import Path\npath = Path(\"notes.txt\")\npath.write_text(\"Study\\nPractice\\nReview\\n\", encoding=\"utf-8\")\nprint(path.read_text(encoding=\"utf-8\"))",
        "hint": "Use pathlib.Path.write_text and read_text.",
        "walkthrough": [
          "Create a Path pointing to the output file.",
          "Write the lines separated by newline characters.",
          "Read the contents back."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "notes.txt contains three lines; printed content matches."
        ]
      },
      {
        "title": "Word count from file",
        "task": "First create story.txt containing hello world again. Then read it and display the number of whitespace-separated words.",
        "example": "\"hello world again\" → 3",
        "solution": "from pathlib import Path\ntext = Path(\"story.txt\").read_text(encoding=\"utf-8\")\nprint(len(text.split()))",
        "hint": "split() without arguments handles spaces and newlines.",
        "walkthrough": [
          "Read the file as text.",
          "Split into whitespace-separated words.",
          "Count using len()."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "hello world again → 3",
          "empty file → 0"
        ],
        "optional": false
      },
      {
        "title": "Save a contact as JSON",
        "task": "Create a contact dictionary and write it to contact.json with indentation. Load it and print the name.",
        "example": "{\"name\":\"Ava\",\"phone\":\"123\"} → Ava",
        "solution": "import json\ncontact = {\"name\": \"Ava\", \"phone\": \"123\"}\nwith open(\"contact.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump(contact, file, indent=2)\nwith open(\"contact.json\", encoding=\"utf-8\") as file:\n    saved = json.load(file)\nprint(saved[\"name\"])",
        "hint": "Use json.dump for files; json.dumps for strings.",
        "walkthrough": [
          "Build a Python dictionary.",
          "Write it as formatted JSON.",
          "Read it back and access the name."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "contact.json is valid JSON; printed name Ava."
        ]
      },
      {
        "title": "Append to a log",
        "task": "Create activity.log containing Start followed by a newline. Append Login and a newline without deleting prior entries.",
        "example": "Before: \"Start\" → after append: \"Start\nLogin\n\"",
        "solution": "with open(\"activity.log\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"Login\\n\")",
        "hint": "Use mode=\"a\" rather than \"w\".",
        "walkthrough": [
          "Open the log for appending.",
          "Write a line followed by a newline.",
          "Check that earlier lines remain intact."
        ],
        "level": "Beginner",
        "language": "python",
        "tests": [
          "File contains Start and Login on separate lines.",
          "Rerun: another Login line is appended."
        ],
        "optional": false
      },
      {
        "title": "CSV expense summary",
        "task": "Create expenses.csv with header category,amount and two data rows: food,12.5 and bus,3. Print the sum using csv.DictReader. Assume valid numeric values.",
        "example": "food,12.5 + bus,3 → 15.5",
        "solution": "import csv\ntotal = 0.0\nwith open(\"expenses.csv\", newline=\"\", encoding=\"utf-8\") as file:\n    for row in csv.DictReader(file):\n        total += float(row[\"amount\"])\nprint(total)",
        "hint": "Use the standard csv module for structured CSV parsing.",
        "walkthrough": [
          "Create a CSV reader with headers.",
          "Convert amount values to floats.",
          "Accumulate and print the total."
        ],
        "level": "Intermediate",
        "language": "python",
        "tests": [
          "Sample file → 15.5",
          "Header only → 0.0"
        ],
        "optional": false
      },
      {
        "title": "Write a CSV report",
        "task": "Create report.csv containing name and quantity columns with two records. Read it back using DictReader and print the total quantity.",
        "example": "A,2 + B,3 → 5",
        "solution": "import csv\nrows = [{\"name\": \"A\", \"quantity\": 2}, {\"name\": \"B\", \"quantity\": 3}]\nwith open(\"report.csv\", \"w\", newline=\"\", encoding=\"utf-8\") as file:\n    writer = csv.DictWriter(file, fieldnames=[\"name\", \"quantity\"])\n    writer.writeheader()\n    writer.writerows(rows)\nwith open(\"report.csv\", newline=\"\", encoding=\"utf-8\") as file:\n    total = sum(int(row[\"quantity\"]) for row in csv.DictReader(file))\nprint(total)",
        "hint": "Use DictWriter and DictReader with newline=\"\".",
        "walkthrough": [
          "Write the header and rows.",
          "Open the saved file for reading.",
          "Convert quantities from text and sum."
        ],
        "level": "Intermediate",
        "language": "python",
        "tests": [
          "Header + two records → 5",
          "Header only → 0"
        ],
        "optional": false
      },
      {
        "title": "Missing JSON file",
        "task": "Try to load data.json. When the file does not exist, use an empty list instead.",
        "example": "Missing file → []",
        "solution": "import json\ntry:\n    with open(\"data.json\", encoding=\"utf-8\") as file:\n        data = json.load(file)\nexcept FileNotFoundError:\n    data = []\nprint(data)",
        "hint": "Catch FileNotFoundError, not every possible exception.",
        "walkthrough": [
          "Try to open and load the file.",
          "Catch the missing-file case.",
          "Initialize a safe default."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "Missing file → []",
          "File containing [1,2] → [1,2]"
        ]
      }
    ],
    "category": "extended",
    "notes": [
      "Use with open(path, mode, encoding=\"utf-8\") as file: to close files safely. Mode r reads, w replaces, a appends. Use pathlib.Path for convenient path operations. Relative paths start at the current working directory.",
      "JSON stores dictionaries, lists, strings, numbers, booleans and null. json.dump writes a Python object to a file; json.load reads it. json.dumps/loads work with strings.",
      "CSV is tabular text. csv.DictReader yields dictionaries using the header as keys; values are strings. csv.DictWriter writes rows with a header. Always open CSV with newline=\"\".",
      "Handle missing files separately from invalid JSON. Never silently erase corrupt data. For exercises, create the stated sample files before running the code."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Modules & environments.",
    "objective": "Persist information between runs with local files.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "oop",
    "title": "Classes & objects",
    "subtitle": "Model data and behavior together.",
    "concept": "A class describes objects with attributes and methods. __init__ initializes an instance; self refers to that instance. Practice small data models before inheritance. Prefer simple functions and dictionaries when a class would add needless complexity.",
    "snippet": "class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance += amount\n\naccount = BankAccount(\"Ava\")\naccount.deposit(50)",
    "takeaways": [
      "self is the instance receiving the method call.",
      "__init__ configures new objects.",
      "Methods are functions bound to objects.",
      "@dataclass can reduce boilerplate for data containers."
    ],
    "mistakes": "Do not confuse class attributes (shared) with instance attributes (per object).",
    "challenges": [
      {
        "title": "Rectangle class",
        "task": "Build Rectangle(width, height) with area() and perimeter() methods.",
        "example": "Rectangle(3,4).area() → 12; perimeter() → 14",
        "solution": "class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\n    def perimeter(self):\n        return 2 * (self.width + self.height)\n\nr = Rectangle(3, 4)\nprint(r.area(), r.perimeter())",
        "hint": "Store width and height using self.",
        "walkthrough": [
          "Initialize instance attributes in __init__.",
          "Implement both formulas as methods.",
          "Create and test a rectangle."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "3,4 → area 12, perimeter 14",
          "1,1 → area 1, perimeter 4"
        ]
      },
      {
        "title": "Bank account rules",
        "task": "Create a BankAccount with deposit and withdraw methods. Reject negative initial balances, nonpositive amounts and withdrawals above balance.",
        "example": "Balance 100, withdraw 30 → 70",
        "solution": "class BankAccount:\n    def __init__(self, balance=0):\n        if balance < 0:\n            raise ValueError(\"Balance must not be negative\")\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError(\"Amount must be positive\")\n        self.balance += amount\n\n    def withdraw(self, amount):\n        if amount <= 0 or amount > self.balance:\n            raise ValueError(\"Invalid withdrawal\")\n        self.balance -= amount\n\naccount = BankAccount(100)\naccount.withdraw(30)\nprint(account.balance)",
        "hint": "Check invariants before updating balance.",
        "walkthrough": [
          "Store the account balance.",
          "Validate the amount for deposits and withdrawals.",
          "Only change balance after successful validation."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": false,
        "tests": [
          "Balance 100, withdraw 30 → 70",
          "Withdraw 101 or deposit -1 → ValueError; balance unchanged"
        ]
      },
      {
        "title": "Student dataclass",
        "task": "Use @dataclass to create a Student with name, grades, and an average() method. Use field(default_factory=list).",
        "example": "Student(\"Ava\", [12,18]).average() → 15.0",
        "solution": "from dataclasses import dataclass, field\n\n@dataclass\nclass Student:\n    name: str\n    grades: list[float] = field(default_factory=list)\n\n    def average(self):\n        return sum(self.grades) / len(self.grades) if self.grades else None\n\nprint(Student(\"Ava\", [12, 18]).average())",
        "hint": "Use default_factory to avoid sharing one list across instances.",
        "walkthrough": [
          "Decorate the class with @dataclass.",
          "Use a safe default list factory.",
          "Implement average() with an empty-list guard."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": true,
        "tests": [
          "Reproduce the example above.",
          "Try another valid input; predict the result before running."
        ]
      },
      {
        "title": "Simple inheritance",
        "task": "Create an Animal class with speak(), then Dog overriding it to return \"Woof\".",
        "example": "Dog().speak() → \"Woof\"",
        "solution": "class Animal:\n    def speak(self):\n        return \"...\"\n\nclass Dog(Animal):\n    def speak(self):\n        return \"Woof\"\n\nprint(Dog().speak())",
        "hint": "Use class Dog(Animal) to inherit.",
        "walkthrough": [
          "Implement the base class method.",
          "Create a subclass using parentheses.",
          "Override the method with specialized behavior."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": true,
        "tests": [
          "Reproduce the example above.",
          "Try another valid input; predict the result before running."
        ]
      },
      {
        "title": "Task manager objects",
        "task": "Model Task(title, done=False) and TaskList with add(), complete(index), and pending().",
        "example": "Add \"Study\"; complete index 0 → pending=[]",
        "solution": "from dataclasses import dataclass\n\n@dataclass\nclass Task:\n    title: str\n    done: bool = False\n\nclass TaskList:\n    def __init__(self):\n        self.tasks = []\n\n    def add(self, title):\n        self.tasks.append(Task(title))\n\n    def complete(self, index):\n        self.tasks[index].done = True\n\n    def pending(self):\n        return [task for task in self.tasks if not task.done]\n\nitems = TaskList()\nitems.add(\"Study\")\nitems.complete(0)\nprint(items.pending())",
        "hint": "Keep tasks in an instance list and change the done attribute.",
        "walkthrough": [
          "Define a Task data object.",
          "Implement TaskList storing independent tasks.",
          "Filter pending tasks by done status."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": true,
        "tests": [
          "Reproduce the example above.",
          "Try another valid input; predict the result before running."
        ]
      }
    ],
    "category": "extended",
    "notes": [
      "A class defines behavior and state; an instance is one object. __init__ sets initial attributes, and self identifies the current instance. A method is called as object.method().",
      "Keep per-instance state in __init__, not in shared class-level mutable lists. Check invariants in methods before changing state.",
      "Use a class when several operations belong with shared state. Simple data can stay in dictionaries. Inheritance and dataclasses are optional after you understand ordinary classes.",
      "Optional dataclasses generate common methods. field(default_factory=list) avoids shared mutable default values. Inheritance allows a subclass to override a method."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Files & JSON.",
    "objective": "Model data and behavior together.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "testing",
    "title": "Testing & clean code",
    "subtitle": "Build confidence with repeatable tests and deliberate edge cases.",
    "concept": "Test functions with assert and the standard-library unittest runner. Improve code with descriptive names, type hints, docstrings and small functions. Optional pytest exercises show an alternative runner.",
    "snippet": "def is_even(value: int) -> bool:\n    return value % 2 == 0\n\nassert is_even(4) is True\nassert is_even(5) is False",
    "takeaways": [
      "Test normal cases, boundaries, and invalid inputs.",
      "Use unittest for structured tests; pytest is optional.",
      "Separate pure logic from input/output.",
      "Use descriptive names and concise functions."
    ],
    "mistakes": "Avoid making tests depend on random output or other hidden state without controlling it.",
    "challenges": [
      {
        "title": "Test a palindrome function",
        "task": "Write is_palindrome(text) and at least five tests, including empty text and mixed case.",
        "example": "\"Level\" → True; \"Python\" → False",
        "solution": "def is_palindrome(text):\n    cleaned = \"\".join(text.lower().split())\n    return cleaned == cleaned[::-1]\n\nassert is_palindrome(\"Level\")\nassert is_palindrome(\"Never odd or even\")\nassert is_palindrome(\"\")\nassert not is_palindrome(\"Python\")\nassert is_palindrome(\"a\")",
        "hint": "Think of typical, boundary, and unusual inputs.",
        "walkthrough": [
          "Write the function.",
          "Add expected-true and expected-false tests.",
          "Cover the empty and one-character strings."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "All five assertions pass."
        ]
      },
      {
        "title": "Boundary cases for passwords",
        "task": "Define valid_password(password) as at least 8 characters including a digit and test boundary strings.",
        "example": "\"abcdefgh\" → False; \"abcdefg1\" → True",
        "solution": "def valid_password(password):\n    return len(password) >= 8 and any(ch.isdigit() for ch in password)\n\nassert not valid_password(\"1234567\")\nassert not valid_password(\"abcdefgh\")\nassert valid_password(\"abcdefg1\")\nassert valid_password(\"longpassword42\")",
        "hint": "Test exactly seven and exactly eight characters.",
        "walkthrough": [
          "Implement the two conditions.",
          "Test cases around length eight.",
          "Test missing and present digits."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "All four assertions pass."
        ]
      },
      {
        "title": "Refactor a long function",
        "task": "Split a script that reads input, calculates the total, and prints a receipt into separate functions. Add tests for the calculation.",
        "example": "calculate_total(10,3,0.2) → 36.0",
        "solution": "def calculate_total(price, quantity, tax_rate):\n    return price * quantity * (1 + tax_rate)\n\ndef print_receipt(total):\n    print(f\"Total: {total:.2f}\")\n\ndef main():\n    price = float(input(\"Price: \"))\n    quantity = int(input(\"Quantity: \"))\n    print_receipt(calculate_total(price, quantity, 0.2))\n\nassert calculate_total(10, 3, 0.2) == 36.0\nif __name__ == \"__main__\":\n    main()",
        "hint": "Keep pure calculation separate from reading and printing.",
        "walkthrough": [
          "Extract calculate_total().",
          "Keep console input/output in main().",
          "Test the calculation without needing input()."
        ],
        "level": "Intermediate",
        "language": "python",
        "optional": false,
        "tests": [
          "10,3,0.2 → 36.0",
          "Import module → no input prompt"
        ]
      },
      {
        "title": "Type hints and docstrings",
        "task": "Add type hints and a docstring to a function that finds all positive even numbers from a list.",
        "example": "filter_positive_even([-2,0,2,3,4]) → [2,4]",
        "solution": "def filter_positive_even(numbers: list[int]) -> list[int]:\n    \"\"\"Return positive, even integers from numbers.\"\"\"\n    return [n for n in numbers if n > 0 and n % 2 == 0]\n\nassert filter_positive_even([-2, 0, 2, 3, 4]) == [2, 4]",
        "hint": "Annotate the parameter and return type with list[int].",
        "walkthrough": [
          "Specify input and output types.",
          "Explain the contract in a short docstring.",
          "Filter and test the returned list."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "[-2,0,2,3,4] → [2,4]",
          "[] → []"
        ]
      },
      {
        "title": "Unit tests with unittest",
        "task": "Create test_totals.py. Define total(items), then test an empty list, a single value and multiple values using unittest. Run python -m unittest -v test_totals.",
        "example": "3 passing tests",
        "solution": "import unittest\n\ndef total(items):\n    return sum(items)\n\nclass TotalTests(unittest.TestCase):\n    def test_empty(self):\n        self.assertEqual(total([]), 0)\n    def test_single(self):\n        self.assertEqual(total([7]), 7)\n    def test_multiple(self):\n        self.assertEqual(total([2, 3]), 5)\n\nif __name__ == \"__main__\":\n    unittest.main()",
        "hint": "Use unittest.TestCase and methods starting with test_.",
        "walkthrough": [
          "Define a pure function.",
          "Write a test for each case.",
          "Run the tests and inspect the results."
        ],
        "level": "Intermediate",
        "language": "python",
        "tests": [
          "All three tests pass.",
          "Change sum to len temporarily and observe at least one failure."
        ],
        "optional": false
      },
      {
        "title": "Write a pytest test file",
        "task": "Create calculator.py with add and subtract. Write tests/test_calculator.py with three tests and run pytest.",
        "example": "python -m pytest",
        "solution": "# calculator.py\ndef add(a, b):\n    return a + b\n\ndef subtract(a, b):\n    return a - b\n\n# tests/test_calculator.py\nfrom calculator import add, subtract\n\ndef test_add():\n    assert add(2, 3) == 5\n\ndef test_negative():\n    assert add(-3, 2) == -1\n\ndef test_subtract():\n    assert subtract(5, 2) == 3\n\n# terminal: python -m pip install pytest\n# terminal: python -m pytest",
        "hint": "Run tests from the project root with pytest installed in your venv.",
        "walkthrough": [
          "Create the production module.",
          "Put test_ functions in the tests directory.",
          "Run python -m pytest and inspect results."
        ],
        "level": "Beginner",
        "language": "multifile",
        "optional": true,
        "tests": [
          "Reproduce the example above.",
          "Try another valid input; predict the result before running."
        ]
      }
    ],
    "category": "extended",
    "notes": [
      "A test compares an actual result against an expected result. Separate input/output from logic so the logic can be called without interactive input.",
      "Start with assert for quick checks. unittest is built in; python -m unittest discover can run test_*.py files. Optional pytest is a third-party runner; install it only if you choose that exercise.",
      "Check a normal input, boundary input, empty input and invalid input. Test state changes too, including the absence of unwanted mutation.",
      "Type hints document expected types but do not validate runtime inputs. Use concise functions, descriptive names, docstrings and a main guard. Avoid duplicating logic."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Classes & objects.",
    "objective": "Build confidence with repeatable tests and deliberate edge cases.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "data-bridge",
    "title": "Data processing with Python",
    "subtitle": "Clean, transform, group and summarize ordinary records using only Python.",
    "concept": "Real programs handle lists of records, missing values, duplicates and invalid entries. Write small transformations that accept data and return new data. Learn basic numeric summaries with the standard library. No external data or AI libraries are required.",
    "snippet": "records = [{\"name\": \"A\", \"score\": 12}, {\"name\": \"B\", \"score\": None}]\nvalid = [r[\"score\"] for r in records if r[\"score\"] is not None]\nprint(sum(valid) / len(valid) if valid else None)",
    "takeaways": [
      "None, zero and empty text mean different things.",
      "Validate data before computing summaries.",
      "Preserve original records when transforming.",
      "Use small, testable functions."
    ],
    "mistakes": "Do not use if value to detect missing numbers: zero is valid data.",
    "challenges": [
      {
        "title": "Mean without missing values",
        "task": "Given numbers containing None values, calculate the mean of nonmissing values, or None when none exist.",
        "example": "[10,None,20] → 15.0",
        "solution": "def mean_present(values):\n    clean = [x for x in values if x is not None]\n    return sum(clean) / len(clean) if clean else None\n\nprint(mean_present([10, None, 20]))",
        "hint": "Filter None using is not None; zero is a valid number.",
        "walkthrough": [
          "Filter absent values without excluding zero.",
          "Check the cleaned list is nonempty.",
          "Return its arithmetic mean."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "[10,None,20] → 15.0",
          "[None] or [] → None; [0] → 0.0"
        ]
      },
      {
        "title": "Filter records",
        "task": "Given records with name and active status, return only names of active users.",
        "example": "[{\"name\":\"A\",\"active\":True},{\"name\":\"B\",\"active\":False}] → [\"A\"]",
        "solution": "users = [{\"name\": \"A\", \"active\": True}, {\"name\": \"B\", \"active\": False}]\nactive_names = [u[\"name\"] for u in users if u[\"active\"]]\nprint(active_names)",
        "hint": "A list comprehension can transform and filter at once.",
        "walkthrough": [
          "Iterate over dictionaries.",
          "Keep only active records.",
          "Extract each matching name."
        ],
        "level": "Beginner",
        "language": "python",
        "optional": false,
        "tests": [
          "A active, B inactive → [\"A\"]",
          "[] → []"
        ]
      },
      {
        "title": "Clean numeric records",
        "task": "Convert valid numeric text to integers, discard blank and malformed values, keep zero and negative numbers. Return a new list.",
        "example": "[\"10\", \"\", \"x\", \"0\", \"-2\"] → [10,0,-2]",
        "solution": "def clean(values):\n    result = []\n    for value in values:\n        try:\n            result.append(int(value.strip()))\n        except ValueError:\n            continue\n    return result\n\nprint(clean([\"10\", \"\", \"x\", \"0\", \"-2\"]))",
        "hint": "Handle conversion errors with try/except.",
        "walkthrough": [
          "Loop through strings.",
          "Convert cleaned text.",
          "Skip invalid values without changing the original."
        ],
        "level": "Intermediate",
        "language": "python",
        "tests": [
          "[] → []",
          "[\"0\", \" 3 \"] → [0,3]"
        ],
        "optional": false
      },
      {
        "title": "Deduplicate records by ID",
        "task": "Keep the first record for each ID, preserving order. Do not modify the input.",
        "example": "IDs [1,2,1] → [1,2]",
        "solution": "def unique_records(records):\n    seen = set()\n    result = []\n    for record in records:\n        if record[\"id\"] not in seen:\n            seen.add(record[\"id\"])\n            result.append(record.copy())\n    return result\n\nprint(unique_records([{\"id\": 1}, {\"id\": 2}, {\"id\": 1}]))",
        "hint": "Track seen IDs in a set.",
        "walkthrough": [
          "Loop in original order.",
          "Keep records with unseen IDs.",
          "Copy the flat dictionaries."
        ],
        "level": "Intermediate",
        "language": "python",
        "tests": [
          "[] → []",
          "Same ID with different values → keep first"
        ],
        "optional": false
      },
      {
        "title": "Group and summarize",
        "task": "Given records with category and integer quantity, return total quantity for each category.",
        "example": "fruit: 3 + 2, veg: 4 → {\"fruit\":5,\"veg\":4}",
        "solution": "def totals_by_category(records):\n    totals = {}\n    for record in records:\n        category = record[\"category\"]\n        totals[category] = totals.get(category, 0) + record[\"quantity\"]\n    return totals\n\nprint(totals_by_category([{\"category\":\"fruit\",\"quantity\":3}, {\"category\":\"veg\",\"quantity\":4}, {\"category\":\"fruit\",\"quantity\":2}]))",
        "hint": "Use a dictionary as an accumulator.",
        "walkthrough": [
          "Choose the grouping key.",
          "Add quantities to the previous total.",
          "Return the summary."
        ],
        "level": "Intermediate",
        "language": "python",
        "tests": [
          "[] → {}",
          "One category with quantity 0 → category remains present"
        ],
        "optional": false
      },
      {
        "title": "Numeric summary",
        "task": "Return count, min, max, mean and median for a nonempty list of numbers. Return None for an empty list. Use statistics from the standard library.",
        "example": "[1,2,9] → count 3, min 1, max 9, mean 4, median 2",
        "solution": "from statistics import mean, median\n\ndef summarize(values):\n    if not values:\n        return None\n    return {\"count\": len(values), \"min\": min(values), \"max\": max(values), \"mean\": mean(values), \"median\": median(values)}\n\nprint(summarize([1, 2, 9]))",
        "hint": "statistics.mean and statistics.median are standard-library functions.",
        "walkthrough": [
          "Guard empty data.",
          "Compute each statistic.",
          "Return a dictionary of results."
        ],
        "level": "Intermediate",
        "language": "python",
        "tests": [
          "[] → None",
          "[0] → all numeric summaries zero except count 1",
          "[1,3] → mean and median 2"
        ],
        "optional": false
      }
    ],
    "category": "extended",
    "notes": [
      "A record is often a dictionary, and a collection of records a list. Inspect keys, types and missing fields before processing.",
      "Clean invalid text with strip and safe conversions. Keep zero distinct from None. Remove duplicate IDs with a set, retaining the first occurrence when that is the chosen rule.",
      "Group using a dictionary of totals or lists. Use functions for separate cleaning, transformation and summary steps.",
      "Use statistics.mean and median for numeric summaries. Empty collections require an explicit policy. Preserve original data unless mutation is part of the task."
    ],
    "prerequisites": "Complete the required exercises from earlier stages, especially Testing & clean code.",
    "objective": "Clean, transform, group and summarize ordinary records using only Python.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  },
  {
    "id": "projects",
    "title": "Final project — Railway Station Manager",
    "subtitle": "Combine the entire required Python path in one realistic problem.",
    "concept": "A capstone measures whether you can design a program independently. Plan your data model, write business rules as testable functions, then connect the terminal interface and persistence. Do not begin with the menu: solve the logic first.",
    "snippet": "# Suggested layout (not Python code)\n# main.py              menu and input\n# railway.py           validation and business rules\n# storage.py           JSON and CSV\n# tests/test_railway.py\n# data/station.json\n# README.md",
    "takeaways": [
      "Define invariants: available seats never negative, active quantities positive, IDs unique.",
      "Separate logic, CLI and persistence.",
      "Derive available seats and revenue rather than storing conflicting counters.",
      "Test failure paths and ensure rejected operations do not mutate state."
    ],
    "mistakes": "Do not generate IDs using the number of active bookings or remove cancelled records. Do not overwrite a corrupted file.",
    "notes": [
      "Milestone 1: sketch records and write validation, searching and reporting functions using in-memory data.",
      "Milestone 2: implement booking and cancellation rules; trace seats and revenue manually before adding input.",
      "Milestone 3: add JSON load/save and CSV export; keep failed operations from altering saved data.",
      "Milestone 4: connect a loop-based CLI and test all acceptance cases. Run tests using python -m unittest discover -s tests -v.",
      "The guided code is only a starter dataset and function signatures, not the full solution. The download also contains the brief and acceptance checks."
    ],
    "challenges": [
      {
        "title": "Railway Station Manager",
        "task": "Build a terminal-based Railway Station Manager using only Python 3.11+ and its standard library. Use the provided seed journeys or create equivalent records. No GUI, database or AI libraries.\n\n1. Journey management: list journeys, add a journey, search by origin/destination (case-insensitive), sort by price or available seats. Every journey has a unique ID, origin, destination, departure (HH:MM), capacity and price in whole MAD. Reject duplicate IDs, blank names, identical origin/destination, invalid times, nonpositive capacity and negative price.\n2. Booking: book one or more seats for a passenger. Generate a unique booking ID; record journey ID, passenger, quantity, unit price and active status. Reject unknown journeys, blank passenger names, nonpositive quantities and requests above available capacity. Calculate availability from active bookings. Failed operations must not change state.\n3. Cancellation: cancel an active booking by ID. Restore its seats, preserve the record as cancelled, reject unknown or already-cancelled IDs. IDs must never be reused after cancellation or restart.\n4. Reports: list active/cancelled bookings, search by passenger, compute active tickets sold, available seats and active revenue by journey, plus overall revenue. Export a CSV report with one row per journey. Handle no journeys and no bookings.\n5. Persistence: load/save a JSON object containing journeys, bookings and the next booking ID. A missing file starts with seed journeys and no bookings. Invalid JSON or invalid saved records must be reported; do not silently overwrite the original. Save after successful changes.\n6. Program structure: use main.py for menu and input, railway.py for business rules, storage.py for JSON/CSV, and tests/test_railway.py for tests. Use functions and/or a small Railway class; practice classes in the OOP lesson even if you choose functions here. Separate pure logic from input/output. Use type hints, a main guard and readable names.\n7. Verification: write at least 10 automated tests covering valid bookings, overbooking, cancellation, repeated cancellation, invalid IDs, invalid input, unique IDs, empty reports, persistence round-trip and corrupt JSON. Include a README explaining how to run the app and tests.\n\nOptional extension: add a waiting list with FIFO order, promoting the next eligible request only when enough seats become free.",
        "example": "J001 capacity 3, price 80 MAD. Book 2 → 1 seat left, revenue 160. Book 2 again → rejected. Cancel first booking → 3 seats, revenue 0.",
        "solution": "# Starter data and function signatures only — implement independently.\nSEED_JOURNEYS = [\n    {\"id\": \"J001\", \"origin\": \"Safi\", \"destination\": \"Marrakech\", \"departure\": \"09:00\", \"capacity\": 3, \"price\": 80},\n    {\"id\": \"J002\", \"origin\": \"Safi\", \"destination\": \"Casablanca\", \"departure\": \"13:30\", \"capacity\": 5, \"price\": 120},\n]\n\ndef available_seats(journey, bookings):\n    raise NotImplementedError\n\ndef book_ticket(state, journey_id, passenger, quantity):\n    raise NotImplementedError\n\ndef cancel_booking(state, booking_id):\n    raise NotImplementedError\n\ndef report(state):\n    raise NotImplementedError",
        "hint": "Start with a journey lookup and a function that derives available seats from active bookings.",
        "walkthrough": [
          "Write down the record fields and validity rules.",
          "Implement and test one business operation at a time.",
          "Add storage and the CLI only after the logic works.",
          "Run all acceptance tests and document your decisions."
        ],
        "level": "Advanced",
        "language": "python",
        "tests": [
          "Book 2 of 3 seats → availability 1 and revenue 160.",
          "Request 2 more → reject, no state changes.",
          "Cancel first booking → availability 3, revenue 0.",
          "Cancel same booking again → reject.",
          "Book again after cancellation and restart → new ID, not reused.",
          "Unknown journey/booking, blank name, quantity 0 or -1 → reject.",
          "Duplicate journey ID, negative price, invalid departure → reject.",
          "Search \"safi\" finds Safi records; unknown search gives empty results.",
          "Empty journeys/bookings → zero totals, no division or lookup error.",
          "Save then load → equivalent state; malformed JSON → error and file preserved.",
          "CSV has expected headers and one row per journey."
        ],
        "optional": false
      }
    ],
    "category": "projects",
    "prerequisites": "Complete the required exercises from earlier stages, especially Data processing with Python.",
    "objective": "Combine the entire required Python path in one realistic problem.",
    "check": "Explain the main concept in your own words, solve a required exercise without revealing code, and verify its expected and edge-case results."
  }
];

export const glossary = [
  [
    "Variable",
    "A name bound to a value in memory."
  ],
  [
    "Expression",
    "Code that evaluates to a value."
  ],
  [
    "Statement",
    "An instruction Python executes."
  ],
  [
    "Type",
    "The kind of data a value represents."
  ],
  [
    "Iterable",
    "An object that can provide its elements one by one."
  ],
  [
    "Mutable",
    "An object whose contents may change after creation."
  ],
  [
    "Immutable",
    "An object that cannot be changed in place."
  ],
  [
    "Index",
    "A zero-based location in a sequence."
  ],
  [
    "Slice",
    "A way to select a range of elements from a sequence."
  ],
  [
    "Parameter",
    "A name in a function definition."
  ],
  [
    "Argument",
    "A value passed to a function when calling it."
  ],
  [
    "Return value",
    "A value sent back to the function caller."
  ],
  [
    "Scope",
    "The region of a program in which a name can be resolved."
  ],
  [
    "Exception",
    "A runtime signal that an operation failed or was interrupted."
  ],
  [
    "Traceback",
    "The chain of calls and source lines associated with an exception."
  ],
  [
    "Module",
    "A Python source file that can be imported."
  ],
  [
    "Package",
    "A collection of related Python modules."
  ],
  [
    "Virtual environment",
    "An isolated Python interpreter and installed dependency context."
  ],
  [
    "Class",
    "A template describing data and behavior of objects."
  ],
  [
    "Instance",
    "An object created from a class."
  ],
  [
    "Comprehension",
    "Concise syntax for producing collections from iterables."
  ],
  [
    "Big O",
    "A description of how resource use grows with input size."
  ],
  [
    "Edge case",
    "An unusual or boundary input that could expose a bug."
  ],
  [
    "Unit test",
    "A small automated check of a unit of behavior."
  ],
  [
    "JSON",
    "A text format for structured data exchange."
  ],
  [
    "CLI",
    "Command-line interface, typically run from a terminal."
  ],
  [
    "List",
    "A mutable ordered sequence in Python."
  ],
  [
    "Tuple",
    "An immutable ordered sequence in Python."
  ],
  [
    "Dictionary",
    "A mapping from hashable keys to values."
  ],
  [
    "Set",
    "A collection of distinct hashable values."
  ],
  [
    "Alias",
    "Another name referencing the same object."
  ],
  [
    "Iterator",
    "An object that yields values one at a time."
  ],
  [
    "Generator",
    "An iterator produced by a generator function or expression."
  ],
  [
    "CSV",
    "A tabular text format with rows and columns."
  ],
  [
    "Invariant",
    "A rule that must stay true before and after an operation."
  ],
  [
    "Persistence",
    "Saving state so it survives restarting a program."
  ]
];
export const totalChallenges = stages.reduce((n,s)=>n+s.challenges.length,0);
export const coreCount = stages.filter(s=>s.category === "core").length;
export const requiredCount = stages.reduce((n,s)=>n+s.challenges.filter(c=>!c.optional).length,0);
