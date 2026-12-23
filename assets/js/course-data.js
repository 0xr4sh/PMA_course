window.WKP_COURSE = {
  "modules": [
    {
      "id": "m0",
      "num": "00",
      "title": "Introduction & Primer",
      "subtitle": "The analyst's mindset and the shape of the book",
      "outcome": "Explain what malware analysis is for, how to stay safe while doing it, and how the book's techniques fit together.",
      "chapters": [
        "intro",
        "ch00"
      ]
    },
    {
      "id": "m1",
      "num": "01",
      "title": "Basic Analysis",
      "subtitle": "Safe labs, quick triage, and observable behavior",
      "outcome": "Triage a suspicious sample statically and dynamically, and document the host and network indicators it produces.",
      "chapters": [
        "ch01",
        "ch02",
        "ch03"
      ]
    },
    {
      "id": "m2",
      "num": "02",
      "title": "Advanced Static Analysis",
      "subtitle": "Disassembly, IDA Pro, and compiled-code patterns",
      "outcome": "Read a disassembly listing, identify high-level constructs, and reconstruct what a malicious Windows program does without running it.",
      "chapters": [
        "ch04",
        "ch05",
        "ch06",
        "ch07"
      ]
    },
    {
      "id": "m3",
      "num": "03",
      "title": "Advanced Dynamic Analysis",
      "subtitle": "Debuggers, breakpoints, and live process inspection",
      "outcome": "Set breakpoints, inspect memory and registers, and trace a malicious binary or driver through a debugger.",
      "chapters": [
        "ch08",
        "ch09",
        "ch10"
      ]
    },
    {
      "id": "m4",
      "num": "04",
      "title": "Malware Functionality",
      "subtitle": "Behaviors, persistence, stealth, and network signatures",
      "outcome": "Map observed code and traffic to malware capabilities, and write host- and network-based indicators that catch them.",
      "chapters": [
        "ch11",
        "ch12",
        "ch13",
        "ch14"
      ]
    },
    {
      "id": "m5",
      "num": "05",
      "title": "Anti-Reverse-Engineering",
      "subtitle": "Disassembly, debugging, VM, and packing tricks",
      "outcome": "Recognize common anti-analysis techniques and choose practical ways around them.",
      "chapters": [
        "ch15",
        "ch16",
        "ch17",
        "ch18"
      ]
    },
    {
      "id": "m6",
      "num": "06",
      "title": "Special Topics",
      "subtitle": "Shellcode, C++, and 64-bit binaries",
      "outcome": "Load and inspect shellcode, read C++ object code, and adapt your analysis to x64 targets.",
      "chapters": [
        "ch19",
        "ch20",
        "ch21"
      ]
    },
    {
      "id": "m7",
      "num": "07",
      "title": "Appendices",
      "subtitle": "Reference functions, tools, and lab solutions",
      "outcome": "Look up API behavior and tooling quickly, and check your lab work against the authors' step-by-step solutions.",
      "chapters": [
        "appA",
        "appB",
        "appC"
      ]
    }
  ],
  "chapters": [
    {
      "id": "intro",
      "num": -1,
      "title": "Introduction",
      "fullTitle": "Introduction",
      "label": "Introduction",
      "short": "Intro",
      "kicker": "Introduction",
      "rowBadge": "IN",
      "module": "m0",
      "file": "chapters/intro.html",
      "readMin": 11,
      "figures": 0,
      "words": 1863,
      "partCount": 4,
      "parts": [
        {
          "id": "intro-01",
          "file": "chapters/intro-01.html",
          "title": "What Is Malware Analysis?",
          "readMin": 4,
          "figures": 0
        },
        {
          "id": "intro-02",
          "file": "chapters/intro-02.html",
          "title": "Prerequisites",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "intro-03",
          "file": "chapters/intro-03.html",
          "title": "Practical, Hands-On Learning",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "intro-04",
          "file": "chapters/intro-04.html",
          "title": "What’s in the Book?",
          "readMin": 4,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch00",
      "num": 0,
      "title": "Malware Analysis Primer",
      "fullTitle": "Chapter 0 · Malware Analysis Primer",
      "label": "Chapter 00",
      "short": "Ch 00",
      "kicker": "Chapter 00",
      "rowBadge": "00",
      "module": "m0",
      "file": "chapters/ch00.html",
      "readMin": 9,
      "figures": 0,
      "words": 1569,
      "partCount": 4,
      "parts": [
        {
          "id": "ch00-01",
          "file": "chapters/ch00-01.html",
          "title": "The Goals of Malware Analysis",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch00-02",
          "file": "chapters/ch00-02.html",
          "title": "Malware Analysis Techniques",
          "readMin": 3,
          "figures": 0
        },
        {
          "id": "ch00-03",
          "file": "chapters/ch00-03.html",
          "title": "Types of Malware",
          "readMin": 4,
          "figures": 0
        },
        {
          "id": "ch00-04",
          "file": "chapters/ch00-04.html",
          "title": "General Rules for Malware Analysis",
          "readMin": 2,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch01",
      "num": 1,
      "title": "Basic Static Techniques",
      "fullTitle": "Chapter 1 · Basic Static Techniques",
      "label": "Chapter 01",
      "short": "Ch 01",
      "kicker": "Chapter 01",
      "rowBadge": "01",
      "module": "m1",
      "file": "chapters/ch01.html",
      "readMin": 39,
      "figures": 9,
      "words": 6888,
      "partCount": 10,
      "parts": [
        {
          "id": "ch01-01",
          "file": "chapters/ch01-01.html",
          "title": "Antivirus Scanning: A Useful First Step",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch01-02",
          "file": "chapters/ch01-02.html",
          "title": "Hashing: A Fingerprint for Malware",
          "readMin": 1,
          "figures": 1
        },
        {
          "id": "ch01-03",
          "file": "chapters/ch01-03.html",
          "title": "Finding Strings",
          "readMin": 4,
          "figures": 2
        },
        {
          "id": "ch01-04",
          "file": "chapters/ch01-04.html",
          "title": "Packed and Obfuscated Malware",
          "readMin": 4,
          "figures": 2
        },
        {
          "id": "ch01-05",
          "file": "chapters/ch01-05.html",
          "title": "Portable Executable File Format",
          "readMin": 1,
          "figures": 0
        },
        {
          "id": "ch01-06",
          "file": "chapters/ch01-06.html",
          "title": "Linked Libraries and Functions",
          "readMin": 9,
          "figures": 1
        },
        {
          "id": "ch01-07",
          "file": "chapters/ch01-07.html",
          "title": "Static Analysis in Practice",
          "readMin": 6,
          "figures": 0
        },
        {
          "id": "ch01-08",
          "file": "chapters/ch01-08.html",
          "title": "The PE File Headers and Sections",
          "readMin": 11,
          "figures": 3
        },
        {
          "id": "ch01-09",
          "file": "chapters/ch01-09.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        },
        {
          "id": "ch01-10",
          "file": "chapters/ch01-10.html",
          "title": "Labs",
          "readMin": 4,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch02",
      "num": 2,
      "title": "Malware Analysis in Virtual Machines",
      "fullTitle": "Chapter 2 · Malware Analysis in Virtual Machines",
      "label": "Chapter 02",
      "short": "Ch 02",
      "kicker": "Chapter 02",
      "rowBadge": "02",
      "module": "m1",
      "file": "chapters/ch02.html",
      "readMin": 18,
      "figures": 6,
      "words": 3110,
      "partCount": 6,
      "parts": [
        {
          "id": "ch02-01",
          "file": "chapters/ch02-01.html",
          "title": "The Structure of a Virtual Machine",
          "readMin": 4,
          "figures": 1
        },
        {
          "id": "ch02-02",
          "file": "chapters/ch02-02.html",
          "title": "Creating Your Malware Analysis Machine",
          "readMin": 6,
          "figures": 3
        },
        {
          "id": "ch02-03",
          "file": "chapters/ch02-03.html",
          "title": "Using Your Malware Analysis Machine",
          "readMin": 6,
          "figures": 2
        },
        {
          "id": "ch02-04",
          "file": "chapters/ch02-04.html",
          "title": "The Risks of Using VMware for Malware Analysis",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch02-05",
          "file": "chapters/ch02-05.html",
          "title": "Record/Replay: Running Your Computer in Reverse",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch02-06",
          "file": "chapters/ch02-06.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch03",
      "num": 3,
      "title": "Basic Dynamic Analysis",
      "fullTitle": "Chapter 3 · Basic Dynamic Analysis",
      "label": "Chapter 03",
      "short": "Ch 03",
      "kicker": "Chapter 03",
      "rowBadge": "03",
      "module": "m1",
      "file": "chapters/ch03.html",
      "readMin": 38,
      "figures": 16,
      "words": 6759,
      "partCount": 11,
      "parts": [
        {
          "id": "ch03-01",
          "file": "chapters/ch03-01.html",
          "title": "Sandboxes: The Quick-and-Dirty Approach",
          "readMin": 6,
          "figures": 1
        },
        {
          "id": "ch03-02",
          "file": "chapters/ch03-02.html",
          "title": "Running Malware",
          "readMin": 4,
          "figures": 0
        },
        {
          "id": "ch03-03",
          "file": "chapters/ch03-03.html",
          "title": "Monitoring with Process Monitor",
          "readMin": 7,
          "figures": 3
        },
        {
          "id": "ch03-04",
          "file": "chapters/ch03-04.html",
          "title": "Viewing Processes with Process Explorer",
          "readMin": 6,
          "figures": 3
        },
        {
          "id": "ch03-05",
          "file": "chapters/ch03-05.html",
          "title": "Comparing Registry Snapshots with Regshot",
          "readMin": 2,
          "figures": 1
        },
        {
          "id": "ch03-06",
          "file": "chapters/ch03-06.html",
          "title": "Faking a Network",
          "readMin": 5,
          "figures": 1
        },
        {
          "id": "ch03-07",
          "file": "chapters/ch03-07.html",
          "title": "Packet Sniffing with Wireshark",
          "readMin": 2,
          "figures": 2
        },
        {
          "id": "ch03-08",
          "file": "chapters/ch03-08.html",
          "title": "Using INetSim",
          "readMin": 4,
          "figures": 0
        },
        {
          "id": "ch03-09",
          "file": "chapters/ch03-09.html",
          "title": "Basic Dynamic Tools in Practice",
          "readMin": 5,
          "figures": 5
        },
        {
          "id": "ch03-10",
          "file": "chapters/ch03-10.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        },
        {
          "id": "ch03-11",
          "file": "chapters/ch03-11.html",
          "title": "Labs",
          "readMin": 2,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch04",
      "num": 4,
      "title": "A Crash Course in x86 Disassembly",
      "fullTitle": "Chapter 4 · A Crash Course in x86 Disassembly",
      "label": "Chapter 04",
      "short": "Ch 04",
      "kicker": "Chapter 04",
      "rowBadge": "04",
      "module": "m2",
      "file": "chapters/ch04.html",
      "readMin": 43,
      "figures": 8,
      "words": 7623,
      "partCount": 4,
      "parts": [
        {
          "id": "ch04-01",
          "file": "chapters/ch04-01.html",
          "title": "Levels of Abstraction",
          "readMin": 5,
          "figures": 1
        },
        {
          "id": "ch04-02",
          "file": "chapters/ch04-02.html",
          "title": "Reverse-Engineering",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch04-03",
          "file": "chapters/ch04-03.html",
          "title": "The x86 Architecture",
          "readMin": 37,
          "figures": 7
        },
        {
          "id": "ch04-04",
          "file": "chapters/ch04-04.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch05",
      "num": 5,
      "title": "IDA Pro",
      "fullTitle": "Chapter 5 · IDA Pro",
      "label": "Chapter 05",
      "short": "Ch 05",
      "kicker": "Chapter 05",
      "rowBadge": "05",
      "module": "m2",
      "file": "chapters/ch05.html",
      "readMin": 38,
      "figures": 12,
      "words": 6710,
      "partCount": 9,
      "parts": [
        {
          "id": "ch05-01",
          "file": "chapters/ch05-01.html",
          "title": "Loading an Executable",
          "readMin": 5,
          "figures": 1
        },
        {
          "id": "ch05-02",
          "file": "chapters/ch05-02.html",
          "title": "The IDA Pro Interface",
          "readMin": 10,
          "figures": 4
        },
        {
          "id": "ch05-03",
          "file": "chapters/ch05-03.html",
          "title": "Using Cross-References",
          "readMin": 3,
          "figures": 1
        },
        {
          "id": "ch05-04",
          "file": "chapters/ch05-04.html",
          "title": "Analyzing Functions",
          "readMin": 3,
          "figures": 0
        },
        {
          "id": "ch05-05",
          "file": "chapters/ch05-05.html",
          "title": "Using Graphing Options",
          "readMin": 3,
          "figures": 3
        },
        {
          "id": "ch05-06",
          "file": "chapters/ch05-06.html",
          "title": "Enhancing Disassembly",
          "readMin": 8,
          "figures": 2
        },
        {
          "id": "ch05-07",
          "file": "chapters/ch05-07.html",
          "title": "Extending IDA with Plug-ins",
          "readMin": 6,
          "figures": 1
        },
        {
          "id": "ch05-08",
          "file": "chapters/ch05-08.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        },
        {
          "id": "ch05-09",
          "file": "chapters/ch05-09.html",
          "title": "Labs",
          "readMin": 3,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch06",
      "num": 6,
      "title": "Recognizing C Code Constructs in Assembly",
      "fullTitle": "Chapter 6 · Recognizing C Code Constructs in Assembly",
      "label": "Chapter 06",
      "short": "Ch 06",
      "kicker": "Chapter 06",
      "rowBadge": "06",
      "module": "m2",
      "file": "chapters/ch06.html",
      "readMin": 38,
      "figures": 4,
      "words": 6741,
      "partCount": 11,
      "parts": [
        {
          "id": "ch06-01",
          "file": "chapters/ch06-01.html",
          "title": "Global vs. Local Variables",
          "readMin": 6,
          "figures": 0
        },
        {
          "id": "ch06-02",
          "file": "chapters/ch06-02.html",
          "title": "Disassembling Arithmetic Operations",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch06-03",
          "file": "chapters/ch06-03.html",
          "title": "Recognizing if Statements",
          "readMin": 5,
          "figures": 1
        },
        {
          "id": "ch06-04",
          "file": "chapters/ch06-04.html",
          "title": "Recognizing Loops",
          "readMin": 4,
          "figures": 1
        },
        {
          "id": "ch06-05",
          "file": "chapters/ch06-05.html",
          "title": "Understanding Function Call Conventions",
          "readMin": 6,
          "figures": 0
        },
        {
          "id": "ch06-06",
          "file": "chapters/ch06-06.html",
          "title": "Analyzing switch Statements",
          "readMin": 6,
          "figures": 2
        },
        {
          "id": "ch06-07",
          "file": "chapters/ch06-07.html",
          "title": "Disassembling Arrays",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch06-08",
          "file": "chapters/ch06-08.html",
          "title": "Identifying Structs",
          "readMin": 4,
          "figures": 0
        },
        {
          "id": "ch06-09",
          "file": "chapters/ch06-09.html",
          "title": "Analyzing Linked List Traversal",
          "readMin": 4,
          "figures": 0
        },
        {
          "id": "ch06-10",
          "file": "chapters/ch06-10.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        },
        {
          "id": "ch06-11",
          "file": "chapters/ch06-11.html",
          "title": "Labs",
          "readMin": 2,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch07",
      "num": 7,
      "title": "Analyzing Malicious Windows Programs",
      "fullTitle": "Chapter 7 · Analyzing Malicious Windows Programs",
      "label": "Chapter 07",
      "short": "Ch 07",
      "kicker": "Chapter 07",
      "rowBadge": "07",
      "module": "m2",
      "file": "chapters/ch07.html",
      "readMin": 60,
      "figures": 4,
      "words": 10696,
      "partCount": 8,
      "parts": [
        {
          "id": "ch07-01",
          "file": "chapters/ch07-01.html",
          "title": "The Windows API",
          "readMin": 10,
          "figures": 0
        },
        {
          "id": "ch07-02",
          "file": "chapters/ch07-02.html",
          "title": "The Windows Registry",
          "readMin": 8,
          "figures": 1
        },
        {
          "id": "ch07-03",
          "file": "chapters/ch07-03.html",
          "title": "Networking APIs",
          "readMin": 4,
          "figures": 0
        },
        {
          "id": "ch07-04",
          "file": "chapters/ch07-04.html",
          "title": "Following Running Malware",
          "readMin": 30,
          "figures": 1
        },
        {
          "id": "ch07-05",
          "file": "chapters/ch07-05.html",
          "title": "Kernel vs. User Mode",
          "readMin": 3,
          "figures": 0
        },
        {
          "id": "ch07-06",
          "file": "chapters/ch07-06.html",
          "title": "The Native API",
          "readMin": 5,
          "figures": 2
        },
        {
          "id": "ch07-07",
          "file": "chapters/ch07-07.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        },
        {
          "id": "ch07-08",
          "file": "chapters/ch07-08.html",
          "title": "Labs",
          "readMin": 2,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch08",
      "num": 8,
      "title": "Debugging",
      "fullTitle": "Chapter 8 · Debugging",
      "label": "Chapter 08",
      "short": "Ch 08",
      "kicker": "Chapter 08",
      "rowBadge": "08",
      "module": "m3",
      "file": "chapters/ch08.html",
      "readMin": 26,
      "figures": 2,
      "words": 4627,
      "partCount": 7,
      "parts": [
        {
          "id": "ch08-01",
          "file": "chapters/ch08-01.html",
          "title": "Source-Level vs. Assembly-Level Debuggers",
          "readMin": 3,
          "figures": 0
        },
        {
          "id": "ch08-02",
          "file": "chapters/ch08-02.html",
          "title": "Kernel vs. User-Mode Debugging",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch08-03",
          "file": "chapters/ch08-03.html",
          "title": "Using a Debugger",
          "readMin": 15,
          "figures": 2
        },
        {
          "id": "ch08-04",
          "file": "chapters/ch08-04.html",
          "title": "Exceptions",
          "readMin": 4,
          "figures": 0
        },
        {
          "id": "ch08-05",
          "file": "chapters/ch08-05.html",
          "title": "Modifying Execution with a Debugger",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch08-06",
          "file": "chapters/ch08-06.html",
          "title": "Modifying Program Execution in Practice",
          "readMin": 3,
          "figures": 0
        },
        {
          "id": "ch08-07",
          "file": "chapters/ch08-07.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch09",
      "num": 9,
      "title": "OllyDbg",
      "fullTitle": "Chapter 9 · OllyDbg",
      "label": "Chapter 09",
      "short": "Ch 09",
      "kicker": "Chapter 09",
      "rowBadge": "09",
      "module": "m3",
      "file": "chapters/ch09.html",
      "readMin": 44,
      "figures": 17,
      "words": 7781,
      "partCount": 16,
      "parts": [
        {
          "id": "ch09-01",
          "file": "chapters/ch09-01.html",
          "title": "Loading Malware",
          "readMin": 5,
          "figures": 1
        },
        {
          "id": "ch09-02",
          "file": "chapters/ch09-02.html",
          "title": "The OllyDbg Interface",
          "readMin": 2,
          "figures": 2
        },
        {
          "id": "ch09-03",
          "file": "chapters/ch09-03.html",
          "title": "Memory Map",
          "readMin": 5,
          "figures": 2
        },
        {
          "id": "ch09-04",
          "file": "chapters/ch09-04.html",
          "title": "Viewing Threads and Stacks",
          "readMin": 2,
          "figures": 1
        },
        {
          "id": "ch09-05",
          "file": "chapters/ch09-05.html",
          "title": "Executing Code",
          "readMin": 4,
          "figures": 0
        },
        {
          "id": "ch09-06",
          "file": "chapters/ch09-06.html",
          "title": "Breakpoints",
          "readMin": 8,
          "figures": 2
        },
        {
          "id": "ch09-07",
          "file": "chapters/ch09-07.html",
          "title": "Loading DLLs",
          "readMin": 3,
          "figures": 2
        },
        {
          "id": "ch09-08",
          "file": "chapters/ch09-08.html",
          "title": "Tracing",
          "readMin": 4,
          "figures": 1
        },
        {
          "id": "ch09-09",
          "file": "chapters/ch09-09.html",
          "title": "Exception Handling",
          "readMin": 1,
          "figures": 1
        },
        {
          "id": "ch09-10",
          "file": "chapters/ch09-10.html",
          "title": "Patching",
          "readMin": 3,
          "figures": 2
        },
        {
          "id": "ch09-11",
          "file": "chapters/ch09-11.html",
          "title": "Analyzing Shellcode",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch09-12",
          "file": "chapters/ch09-12.html",
          "title": "Assistance Features",
          "readMin": 2,
          "figures": 1
        },
        {
          "id": "ch09-13",
          "file": "chapters/ch09-13.html",
          "title": "Plug-ins",
          "readMin": 4,
          "figures": 2
        },
        {
          "id": "ch09-14",
          "file": "chapters/ch09-14.html",
          "title": "Scriptable Debugging",
          "readMin": 3,
          "figures": 0
        },
        {
          "id": "ch09-15",
          "file": "chapters/ch09-15.html",
          "title": "Conclusion",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch09-16",
          "file": "chapters/ch09-16.html",
          "title": "Labs",
          "readMin": 3,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch10",
      "num": 10,
      "title": "Kernel Debugging with WinDbg",
      "fullTitle": "Chapter 10 · Kernel Debugging with WinDbg",
      "label": "Chapter 10",
      "short": "Ch 10",
      "kicker": "Chapter 10",
      "rowBadge": "10",
      "module": "m3",
      "file": "chapters/ch10.html",
      "readMin": 45,
      "figures": 4,
      "words": 8011,
      "partCount": 10,
      "parts": [
        {
          "id": "ch10-01",
          "file": "chapters/ch10-01.html",
          "title": "Drivers and Kernel Code",
          "readMin": 4,
          "figures": 1
        },
        {
          "id": "ch10-02",
          "file": "chapters/ch10-02.html",
          "title": "Setting Up Kernel Debugging",
          "readMin": 5,
          "figures": 2
        },
        {
          "id": "ch10-03",
          "file": "chapters/ch10-03.html",
          "title": "Using WinDbg",
          "readMin": 4,
          "figures": 0
        },
        {
          "id": "ch10-04",
          "file": "chapters/ch10-04.html",
          "title": "Microsoft Symbols",
          "readMin": 7,
          "figures": 0
        },
        {
          "id": "ch10-05",
          "file": "chapters/ch10-05.html",
          "title": "Kernel Debugging in Practice",
          "readMin": 12,
          "figures": 0
        },
        {
          "id": "ch10-06",
          "file": "chapters/ch10-06.html",
          "title": "Rootkits",
          "readMin": 10,
          "figures": 0
        },
        {
          "id": "ch10-07",
          "file": "chapters/ch10-07.html",
          "title": "Loading Drivers",
          "readMin": 1,
          "figures": 1
        },
        {
          "id": "ch10-08",
          "file": "chapters/ch10-08.html",
          "title": "Kernel Issues for Windows Vista, Windows 7, and x64 Versions",
          "readMin": 3,
          "figures": 0
        },
        {
          "id": "ch10-09",
          "file": "chapters/ch10-09.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        },
        {
          "id": "ch10-10",
          "file": "chapters/ch10-10.html",
          "title": "Labs",
          "readMin": 2,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch11",
      "num": 11,
      "title": "Malware Behavior",
      "fullTitle": "Chapter 11 · Malware Behavior",
      "label": "Chapter 11",
      "short": "Ch 11",
      "kicker": "Chapter 11",
      "rowBadge": "11",
      "module": "m4",
      "file": "chapters/ch11.html",
      "readMin": 40,
      "figures": 4,
      "words": 7189,
      "partCount": 8,
      "parts": [
        {
          "id": "ch11-01",
          "file": "chapters/ch11-01.html",
          "title": "Downloaders and Launchers",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch11-02",
          "file": "chapters/ch11-02.html",
          "title": "Backdoors",
          "readMin": 6,
          "figures": 1
        },
        {
          "id": "ch11-03",
          "file": "chapters/ch11-03.html",
          "title": "Credential Stealers",
          "readMin": 13,
          "figures": 2
        },
        {
          "id": "ch11-04",
          "file": "chapters/ch11-04.html",
          "title": "Persistence Mechanisms",
          "readMin": 10,
          "figures": 0
        },
        {
          "id": "ch11-05",
          "file": "chapters/ch11-05.html",
          "title": "Privilege Escalation",
          "readMin": 5,
          "figures": 0
        },
        {
          "id": "ch11-06",
          "file": "chapters/ch11-06.html",
          "title": "Covering Its Tracks—User-Mode Rootkits",
          "readMin": 6,
          "figures": 1
        },
        {
          "id": "ch11-07",
          "file": "chapters/ch11-07.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        },
        {
          "id": "ch11-08",
          "file": "chapters/ch11-08.html",
          "title": "Labs",
          "readMin": 2,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch12",
      "num": 12,
      "title": "Covert Malware Launching",
      "fullTitle": "Chapter 12 · Covert Malware Launching",
      "label": "Chapter 12",
      "short": "Ch 12",
      "kicker": "Chapter 12",
      "rowBadge": "12",
      "module": "m4",
      "file": "chapters/ch12.html",
      "readMin": 27,
      "figures": 4,
      "words": 4699,
      "partCount": 8,
      "parts": [
        {
          "id": "ch12-01",
          "file": "chapters/ch12-01.html",
          "title": "Launchers",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch12-02",
          "file": "chapters/ch12-02.html",
          "title": "Process Injection",
          "readMin": 8,
          "figures": 2
        },
        {
          "id": "ch12-03",
          "file": "chapters/ch12-03.html",
          "title": "Process Replacement",
          "readMin": 3,
          "figures": 0
        },
        {
          "id": "ch12-04",
          "file": "chapters/ch12-04.html",
          "title": "Hook Injection",
          "readMin": 6,
          "figures": 1
        },
        {
          "id": "ch12-05",
          "file": "chapters/ch12-05.html",
          "title": "Detours",
          "readMin": 2,
          "figures": 1
        },
        {
          "id": "ch12-06",
          "file": "chapters/ch12-06.html",
          "title": "APC Injection",
          "readMin": 6,
          "figures": 0
        },
        {
          "id": "ch12-07",
          "file": "chapters/ch12-07.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        },
        {
          "id": "ch12-08",
          "file": "chapters/ch12-08.html",
          "title": "Labs",
          "readMin": 2,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch13",
      "num": 13,
      "title": "Data Encoding",
      "fullTitle": "Chapter 13 · Data Encoding",
      "label": "Chapter 13",
      "short": "Ch 13",
      "kicker": "Chapter 13",
      "rowBadge": "13",
      "module": "m4",
      "file": "chapters/ch13.html",
      "readMin": 54,
      "figures": 15,
      "words": 9666,
      "partCount": 7,
      "parts": [
        {
          "id": "ch13-01",
          "file": "chapters/ch13-01.html",
          "title": "The Goal of Analyzing Encoding Algorithms",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch13-02",
          "file": "chapters/ch13-02.html",
          "title": "Simple Ciphers",
          "readMin": 23,
          "figures": 8
        },
        {
          "id": "ch13-03",
          "file": "chapters/ch13-03.html",
          "title": "Common Cryptographic Algorithms",
          "readMin": 10,
          "figures": 5
        },
        {
          "id": "ch13-04",
          "file": "chapters/ch13-04.html",
          "title": "Custom Encoding",
          "readMin": 7,
          "figures": 2
        },
        {
          "id": "ch13-05",
          "file": "chapters/ch13-05.html",
          "title": "Decoding",
          "readMin": 12,
          "figures": 0
        },
        {
          "id": "ch13-06",
          "file": "chapters/ch13-06.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        },
        {
          "id": "ch13-07",
          "file": "chapters/ch13-07.html",
          "title": "Labs",
          "readMin": 3,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch14",
      "num": 14,
      "title": "Malware-Focused Network Signatures",
      "fullTitle": "Chapter 14 · Malware-Focused Network Signatures",
      "label": "Chapter 14",
      "short": "Ch 14",
      "kicker": "Chapter 14",
      "rowBadge": "14",
      "module": "m4",
      "file": "chapters/ch14.html",
      "readMin": 60,
      "figures": 3,
      "words": 10725,
      "partCount": 7,
      "parts": [
        {
          "id": "ch14-01",
          "file": "chapters/ch14-01.html",
          "title": "Network Countermeasures",
          "readMin": 6,
          "figures": 0
        },
        {
          "id": "ch14-02",
          "file": "chapters/ch14-02.html",
          "title": "Safely Investigate an Attacker Online",
          "readMin": 4,
          "figures": 2
        },
        {
          "id": "ch14-03",
          "file": "chapters/ch14-03.html",
          "title": "Content-Based Network Countermeasures",
          "readMin": 12,
          "figures": 0
        },
        {
          "id": "ch14-04",
          "file": "chapters/ch14-04.html",
          "title": "Combining Dynamic and Static Analysis Techniques",
          "readMin": 32,
          "figures": 1
        },
        {
          "id": "ch14-05",
          "file": "chapters/ch14-05.html",
          "title": "Understanding the Attacker’s Perspective",
          "readMin": 3,
          "figures": 0
        },
        {
          "id": "ch14-06",
          "file": "chapters/ch14-06.html",
          "title": "Conclusion",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch14-07",
          "file": "chapters/ch14-07.html",
          "title": "Labs",
          "readMin": 3,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch15",
      "num": 15,
      "title": "Anti-Disassembly",
      "fullTitle": "Chapter 15 · Anti-Disassembly",
      "label": "Chapter 15",
      "short": "Ch 15",
      "kicker": "Chapter 15",
      "rowBadge": "15",
      "module": "m5",
      "file": "chapters/ch15.html",
      "readMin": 46,
      "figures": 6,
      "words": 8258,
      "partCount": 7,
      "parts": [
        {
          "id": "ch15-01",
          "file": "chapters/ch15-01.html",
          "title": "Understanding Anti-Disassembly",
          "readMin": 4,
          "figures": 0
        },
        {
          "id": "ch15-02",
          "file": "chapters/ch15-02.html",
          "title": "Defeating Disassembly Algorithms",
          "readMin": 9,
          "figures": 1
        },
        {
          "id": "ch15-03",
          "file": "chapters/ch15-03.html",
          "title": "Anti-Disassembly Techniques",
          "readMin": 12,
          "figures": 4
        },
        {
          "id": "ch15-04",
          "file": "chapters/ch15-04.html",
          "title": "Obscuring Flow Control",
          "readMin": 14,
          "figures": 1
        },
        {
          "id": "ch15-05",
          "file": "chapters/ch15-05.html",
          "title": "Thwarting Stack-Frame Analysis",
          "readMin": 6,
          "figures": 0
        },
        {
          "id": "ch15-06",
          "file": "chapters/ch15-06.html",
          "title": "Conclusion",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch15-07",
          "file": "chapters/ch15-07.html",
          "title": "Labs",
          "readMin": 2,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch16",
      "num": 16,
      "title": "Anti-Debugging",
      "fullTitle": "Chapter 16 · Anti-Debugging",
      "label": "Chapter 16",
      "short": "Ch 16",
      "kicker": "Chapter 16",
      "rowBadge": "16",
      "module": "m5",
      "file": "chapters/ch16.html",
      "readMin": 28,
      "figures": 6,
      "words": 5037,
      "partCount": 6,
      "parts": [
        {
          "id": "ch16-01",
          "file": "chapters/ch16-01.html",
          "title": "Windows Debugger Detection",
          "readMin": 11,
          "figures": 0
        },
        {
          "id": "ch16-02",
          "file": "chapters/ch16-02.html",
          "title": "Identifying Debugger Behavior",
          "readMin": 6,
          "figures": 0
        },
        {
          "id": "ch16-03",
          "file": "chapters/ch16-03.html",
          "title": "Interfering with Debugger Functionality",
          "readMin": 7,
          "figures": 4
        },
        {
          "id": "ch16-04",
          "file": "chapters/ch16-04.html",
          "title": "Debugger Vulnerabilities",
          "readMin": 4,
          "figures": 2
        },
        {
          "id": "ch16-05",
          "file": "chapters/ch16-05.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        },
        {
          "id": "ch16-06",
          "file": "chapters/ch16-06.html",
          "title": "Labs",
          "readMin": 2,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch17",
      "num": 17,
      "title": "Anti-Virtual Machine Techniques",
      "fullTitle": "Chapter 17 · Anti-Virtual Machine Techniques",
      "label": "Chapter 17",
      "short": "Ch 17",
      "kicker": "Chapter 17",
      "rowBadge": "17",
      "module": "m5",
      "file": "chapters/ch17.html",
      "readMin": 24,
      "figures": 2,
      "words": 4240,
      "partCount": 6,
      "parts": [
        {
          "id": "ch17-01",
          "file": "chapters/ch17-01.html",
          "title": "VMware Artifacts",
          "readMin": 7,
          "figures": 1
        },
        {
          "id": "ch17-02",
          "file": "chapters/ch17-02.html",
          "title": "Vulnerable Instructions",
          "readMin": 11,
          "figures": 1
        },
        {
          "id": "ch17-03",
          "file": "chapters/ch17-03.html",
          "title": "Tweaking Settings",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch17-04",
          "file": "chapters/ch17-04.html",
          "title": "Escaping the Virtual Machine",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch17-05",
          "file": "chapters/ch17-05.html",
          "title": "Conclusion",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch17-06",
          "file": "chapters/ch17-06.html",
          "title": "Labs",
          "readMin": 2,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch18",
      "num": 18,
      "title": "Packers and Unpacking",
      "fullTitle": "Chapter 18 · Packers and Unpacking",
      "label": "Chapter 18",
      "short": "Ch 18",
      "kicker": "Chapter 18",
      "rowBadge": "18",
      "module": "m5",
      "file": "chapters/ch18.html",
      "readMin": 46,
      "figures": 5,
      "words": 8181,
      "partCount": 10,
      "parts": [
        {
          "id": "ch18-01",
          "file": "chapters/ch18-01.html",
          "title": "Packer Anatomy",
          "readMin": 8,
          "figures": 4
        },
        {
          "id": "ch18-02",
          "file": "chapters/ch18-02.html",
          "title": "Identifying Packed Programs",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch18-03",
          "file": "chapters/ch18-03.html",
          "title": "Unpacking Options",
          "readMin": 1,
          "figures": 0
        },
        {
          "id": "ch18-04",
          "file": "chapters/ch18-04.html",
          "title": "Automated Unpacking",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch18-05",
          "file": "chapters/ch18-05.html",
          "title": "Manual Unpacking",
          "readMin": 20,
          "figures": 1
        },
        {
          "id": "ch18-06",
          "file": "chapters/ch18-06.html",
          "title": "Tips and Tricks for Common Packers",
          "readMin": 10,
          "figures": 0
        },
        {
          "id": "ch18-07",
          "file": "chapters/ch18-07.html",
          "title": "Analyzing Without Fully Unpacking",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch18-08",
          "file": "chapters/ch18-08.html",
          "title": "Packed DLLs",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch18-09",
          "file": "chapters/ch18-09.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        },
        {
          "id": "ch18-10",
          "file": "chapters/ch18-10.html",
          "title": "Labs",
          "readMin": 1,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch19",
      "num": 19,
      "title": "Shellcode Analysis",
      "fullTitle": "Chapter 19 · Shellcode Analysis",
      "label": "Chapter 19",
      "short": "Ch 19",
      "kicker": "Chapter 19",
      "rowBadge": "19",
      "module": "m6",
      "file": "chapters/ch19.html",
      "readMin": 36,
      "figures": 3,
      "words": 6403,
      "partCount": 10,
      "parts": [
        {
          "id": "ch19-01",
          "file": "chapters/ch19-01.html",
          "title": "Loading Shellcode for Analysis",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch19-02",
          "file": "chapters/ch19-02.html",
          "title": "Position-Independent Code",
          "readMin": 3,
          "figures": 0
        },
        {
          "id": "ch19-03",
          "file": "chapters/ch19-03.html",
          "title": "Identifying Execution Location",
          "readMin": 9,
          "figures": 0
        },
        {
          "id": "ch19-04",
          "file": "chapters/ch19-04.html",
          "title": "Manual Symbol Resolution",
          "readMin": 10,
          "figures": 2
        },
        {
          "id": "ch19-05",
          "file": "chapters/ch19-05.html",
          "title": "A Full Hello World Example",
          "readMin": 5,
          "figures": 0
        },
        {
          "id": "ch19-06",
          "file": "chapters/ch19-06.html",
          "title": "Shellcode Encodings",
          "readMin": 3,
          "figures": 0
        },
        {
          "id": "ch19-07",
          "file": "chapters/ch19-07.html",
          "title": "NOP Sleds",
          "readMin": 1,
          "figures": 1
        },
        {
          "id": "ch19-08",
          "file": "chapters/ch19-08.html",
          "title": "Finding Shellcode",
          "readMin": 4,
          "figures": 0
        },
        {
          "id": "ch19-09",
          "file": "chapters/ch19-09.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        },
        {
          "id": "ch19-10",
          "file": "chapters/ch19-10.html",
          "title": "Labs",
          "readMin": 2,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch20",
      "num": 20,
      "title": "C++ Analysis",
      "fullTitle": "Chapter 20 · C++ Analysis",
      "label": "Chapter 20",
      "short": "Ch 20",
      "kicker": "Chapter 20",
      "rowBadge": "20",
      "module": "m6",
      "file": "chapters/ch20.html",
      "readMin": 23,
      "figures": 3,
      "words": 4042,
      "partCount": 5,
      "parts": [
        {
          "id": "ch20-01",
          "file": "chapters/ch20-01.html",
          "title": "Object-Oriented Programming",
          "readMin": 9,
          "figures": 1
        },
        {
          "id": "ch20-02",
          "file": "chapters/ch20-02.html",
          "title": "Virtual vs. Nonvirtual Functions",
          "readMin": 10,
          "figures": 2
        },
        {
          "id": "ch20-03",
          "file": "chapters/ch20-03.html",
          "title": "Creating and Destroying Objects",
          "readMin": 3,
          "figures": 0
        },
        {
          "id": "ch20-04",
          "file": "chapters/ch20-04.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        },
        {
          "id": "ch20-05",
          "file": "chapters/ch20-05.html",
          "title": "Labs",
          "readMin": 2,
          "figures": 0
        }
      ]
    },
    {
      "id": "ch21",
      "num": 21,
      "title": "64-Bit Malware",
      "fullTitle": "Chapter 21 · 64-Bit Malware",
      "label": "Chapter 21",
      "short": "Ch 21",
      "kicker": "Chapter 21",
      "rowBadge": "21",
      "module": "m6",
      "file": "chapters/ch21.html",
      "readMin": 20,
      "figures": 1,
      "words": 3574,
      "partCount": 6,
      "parts": [
        {
          "id": "ch21-01",
          "file": "chapters/ch21-01.html",
          "title": "Why 64-Bit Malware?",
          "readMin": 4,
          "figures": 0
        },
        {
          "id": "ch21-02",
          "file": "chapters/ch21-02.html",
          "title": "Differences in x64 Architecture",
          "readMin": 11,
          "figures": 1
        },
        {
          "id": "ch21-03",
          "file": "chapters/ch21-03.html",
          "title": "Windows 32-Bit on Windows 64-Bit",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch21-04",
          "file": "chapters/ch21-04.html",
          "title": "64-Bit Hints at Malware Functionality",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "ch21-05",
          "file": "chapters/ch21-05.html",
          "title": "Conclusion",
          "readMin": 1,
          "figures": 0
        },
        {
          "id": "ch21-06",
          "file": "chapters/ch21-06.html",
          "title": "Labs",
          "readMin": 2,
          "figures": 0
        }
      ]
    },
    {
      "id": "appA",
      "num": 22,
      "title": "Important Windows Functions",
      "fullTitle": "Appendix A · Important Windows Functions",
      "label": "Appendix A",
      "short": "App A",
      "kicker": "Appendix A",
      "rowBadge": "A",
      "module": "m7",
      "file": "chapters/appA.html",
      "readMin": 17,
      "figures": 0,
      "words": 3033,
      "partCount": 1,
      "parts": [
        {
          "id": "appA-01",
          "file": "chapters/appA-01.html",
          "title": "Function Reference",
          "readMin": 17,
          "figures": 0
        }
      ]
    },
    {
      "id": "appB",
      "num": 23,
      "title": "Tools for Malware Analysis",
      "fullTitle": "Appendix B · Tools for Malware Analysis",
      "label": "Appendix B",
      "short": "App B",
      "kicker": "Appendix B",
      "rowBadge": "B",
      "module": "m7",
      "file": "chapters/appB.html",
      "readMin": 24,
      "figures": 2,
      "words": 4238,
      "partCount": 1,
      "parts": [
        {
          "id": "appB-01",
          "file": "chapters/appB-01.html",
          "title": "Tool Reference",
          "readMin": 24,
          "figures": 2
        }
      ]
    },
    {
      "id": "appC",
      "num": 24,
      "title": "Solutions to Labs",
      "fullTitle": "Appendix C · Solutions to Labs",
      "label": "Appendix C",
      "short": "App C",
      "kicker": "Appendix C",
      "rowBadge": "C",
      "module": "m7",
      "file": "chapters/appC.html",
      "readMin": 506,
      "figures": 69,
      "words": 90974,
      "partCount": 57,
      "parts": [
        {
          "id": "appC-01",
          "file": "chapters/appC-01.html",
          "title": "Lab 1-1 Solutions",
          "readMin": 5,
          "figures": 0
        },
        {
          "id": "appC-02",
          "file": "chapters/appC-02.html",
          "title": "Lab 1-2 Solutions",
          "readMin": 3,
          "figures": 0
        },
        {
          "id": "appC-03",
          "file": "chapters/appC-03.html",
          "title": "Lab 1-3 Solutions",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "appC-04",
          "file": "chapters/appC-04.html",
          "title": "Lab 1-4 Solutions",
          "readMin": 4,
          "figures": 0
        },
        {
          "id": "appC-05",
          "file": "chapters/appC-05.html",
          "title": "Lab 3-1 Solutions",
          "readMin": 6,
          "figures": 4
        },
        {
          "id": "appC-06",
          "file": "chapters/appC-06.html",
          "title": "Lab 3-2 Solutions",
          "readMin": 8,
          "figures": 3
        },
        {
          "id": "appC-07",
          "file": "chapters/appC-07.html",
          "title": "Lab 3-3 Solutions",
          "readMin": 3,
          "figures": 3
        },
        {
          "id": "appC-08",
          "file": "chapters/appC-08.html",
          "title": "Lab 3-4 Solutions",
          "readMin": 3,
          "figures": 1
        },
        {
          "id": "appC-09",
          "file": "chapters/appC-09.html",
          "title": "Lab 5-1 Solutions",
          "readMin": 14,
          "figures": 6
        },
        {
          "id": "appC-10",
          "file": "chapters/appC-10.html",
          "title": "Lab 6-1 Solutions",
          "readMin": 4,
          "figures": 1
        },
        {
          "id": "appC-11",
          "file": "chapters/appC-11.html",
          "title": "Lab 6-2 Solutions",
          "readMin": 10,
          "figures": 1
        },
        {
          "id": "appC-12",
          "file": "chapters/appC-12.html",
          "title": "Lab 6-3 Solutions",
          "readMin": 8,
          "figures": 1
        },
        {
          "id": "appC-13",
          "file": "chapters/appC-13.html",
          "title": "Lab 6-4 Solutions",
          "readMin": 6,
          "figures": 0
        },
        {
          "id": "appC-14",
          "file": "chapters/appC-14.html",
          "title": "Lab 7-1 Solutions",
          "readMin": 9,
          "figures": 0
        },
        {
          "id": "appC-15",
          "file": "chapters/appC-15.html",
          "title": "Lab 7-2 Solutions",
          "readMin": 4,
          "figures": 0
        },
        {
          "id": "appC-16",
          "file": "chapters/appC-16.html",
          "title": "Lab 7-3 Solutions",
          "readMin": 25,
          "figures": 0
        },
        {
          "id": "appC-17",
          "file": "chapters/appC-17.html",
          "title": "Lab 9-1 Solutions",
          "readMin": 21,
          "figures": 8
        },
        {
          "id": "appC-18",
          "file": "chapters/appC-18.html",
          "title": "Lab 9-2 Solutions",
          "readMin": 12,
          "figures": 0
        },
        {
          "id": "appC-19",
          "file": "chapters/appC-19.html",
          "title": "Lab 9-3 Solutions",
          "readMin": 8,
          "figures": 2
        },
        {
          "id": "appC-20",
          "file": "chapters/appC-20.html",
          "title": "Lab 10-1 Solutions",
          "readMin": 12,
          "figures": 0
        },
        {
          "id": "appC-21",
          "file": "chapters/appC-21.html",
          "title": "Lab 10-2 Solutions",
          "readMin": 13,
          "figures": 2
        },
        {
          "id": "appC-22",
          "file": "chapters/appC-22.html",
          "title": "Lab 10-3 Solutions",
          "readMin": 13,
          "figures": 1
        },
        {
          "id": "appC-23",
          "file": "chapters/appC-23.html",
          "title": "Lab 11-1 Solutions",
          "readMin": 9,
          "figures": 1
        },
        {
          "id": "appC-24",
          "file": "chapters/appC-24.html",
          "title": "Lab 11-2 Solutions",
          "readMin": 19,
          "figures": 4
        },
        {
          "id": "appC-25",
          "file": "chapters/appC-25.html",
          "title": "Lab 11-3 Solutions",
          "readMin": 10,
          "figures": 2
        },
        {
          "id": "appC-26",
          "file": "chapters/appC-26.html",
          "title": "Lab 12-1 Solutions",
          "readMin": 8,
          "figures": 1
        },
        {
          "id": "appC-27",
          "file": "chapters/appC-27.html",
          "title": "Lab 12-2 Solutions",
          "readMin": 14,
          "figures": 2
        },
        {
          "id": "appC-28",
          "file": "chapters/appC-28.html",
          "title": "Lab 12-3 Solutions",
          "readMin": 5,
          "figures": 0
        },
        {
          "id": "appC-29",
          "file": "chapters/appC-29.html",
          "title": "Lab 12-4 Solutions",
          "readMin": 15,
          "figures": 0
        },
        {
          "id": "appC-30",
          "file": "chapters/appC-30.html",
          "title": "Lab 13-1 Solutions",
          "readMin": 9,
          "figures": 3
        },
        {
          "id": "appC-31",
          "file": "chapters/appC-31.html",
          "title": "Lab 13-2 Solutions",
          "readMin": 12,
          "figures": 1
        },
        {
          "id": "appC-32",
          "file": "chapters/appC-32.html",
          "title": "Lab 13-3 Solutions",
          "readMin": 17,
          "figures": 4
        },
        {
          "id": "appC-33",
          "file": "chapters/appC-33.html",
          "title": "Lab 14-1 Solutions",
          "readMin": 13,
          "figures": 2
        },
        {
          "id": "appC-34",
          "file": "chapters/appC-34.html",
          "title": "Lab 14-2 Solutions",
          "readMin": 12,
          "figures": 1
        },
        {
          "id": "appC-35",
          "file": "chapters/appC-35.html",
          "title": "Lab 14-3 Solutions",
          "readMin": 17,
          "figures": 3
        },
        {
          "id": "appC-36",
          "file": "chapters/appC-36.html",
          "title": "Lab 15-1 Solutions",
          "readMin": 4,
          "figures": 0
        },
        {
          "id": "appC-37",
          "file": "chapters/appC-37.html",
          "title": "Lab 15-2 Solutions",
          "readMin": 11,
          "figures": 0
        },
        {
          "id": "appC-38",
          "file": "chapters/appC-38.html",
          "title": "Lab 15-3 Solutions",
          "readMin": 7,
          "figures": 0
        },
        {
          "id": "appC-39",
          "file": "chapters/appC-39.html",
          "title": "Lab 16-1 Solutions",
          "readMin": 10,
          "figures": 3
        },
        {
          "id": "appC-40",
          "file": "chapters/appC-40.html",
          "title": "Lab 16-2 Solutions",
          "readMin": 9,
          "figures": 2
        },
        {
          "id": "appC-41",
          "file": "chapters/appC-41.html",
          "title": "Lab 16-3 Solutions",
          "readMin": 10,
          "figures": 0
        },
        {
          "id": "appC-42",
          "file": "chapters/appC-42.html",
          "title": "Lab 17-1 Solutions",
          "readMin": 6,
          "figures": 0
        },
        {
          "id": "appC-43",
          "file": "chapters/appC-43.html",
          "title": "Lab 17-2 Solutions",
          "readMin": 11,
          "figures": 2
        },
        {
          "id": "appC-44",
          "file": "chapters/appC-44.html",
          "title": "Lab 17-3 Solutions",
          "readMin": 13,
          "figures": 1
        },
        {
          "id": "appC-45",
          "file": "chapters/appC-45.html",
          "title": "Lab 18-1 Solutions",
          "readMin": 2,
          "figures": 0
        },
        {
          "id": "appC-46",
          "file": "chapters/appC-46.html",
          "title": "Lab 18-2 Solutions",
          "readMin": 3,
          "figures": 0
        },
        {
          "id": "appC-47",
          "file": "chapters/appC-47.html",
          "title": "Lab 18-3 Solutions",
          "readMin": 7,
          "figures": 1
        },
        {
          "id": "appC-48",
          "file": "chapters/appC-48.html",
          "title": "Lab 18-4 Solutions",
          "readMin": 4,
          "figures": 1
        },
        {
          "id": "appC-49",
          "file": "chapters/appC-49.html",
          "title": "Lab 18-5 Solutions",
          "readMin": 9,
          "figures": 0
        },
        {
          "id": "appC-50",
          "file": "chapters/appC-50.html",
          "title": "Lab 19-1 Solutions",
          "readMin": 5,
          "figures": 0
        },
        {
          "id": "appC-51",
          "file": "chapters/appC-51.html",
          "title": "Lab 19-2 Solutions",
          "readMin": 9,
          "figures": 0
        },
        {
          "id": "appC-52",
          "file": "chapters/appC-52.html",
          "title": "Lab 19-3 Solutions",
          "readMin": 15,
          "figures": 0
        },
        {
          "id": "appC-53",
          "file": "chapters/appC-53.html",
          "title": "Lab 20-1 Solutions",
          "readMin": 3,
          "figures": 0
        },
        {
          "id": "appC-54",
          "file": "chapters/appC-54.html",
          "title": "Lab 20-2 Solutions",
          "readMin": 8,
          "figures": 0
        },
        {
          "id": "appC-55",
          "file": "chapters/appC-55.html",
          "title": "Lab 20-3 Solutions",
          "readMin": 14,
          "figures": 0
        },
        {
          "id": "appC-56",
          "file": "chapters/appC-56.html",
          "title": "Lab 21-1 Solutions",
          "readMin": 10,
          "figures": 1
        },
        {
          "id": "appC-57",
          "file": "chapters/appC-57.html",
          "title": "Lab 21-2 Solutions",
          "readMin": 9,
          "figures": 1
        }
      ]
    }
  ],
  "totals": {
    "words": 242637,
    "figures": 205,
    "read_min": 1360
  }
};
