document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    const ctaButtons = document.querySelectorAll('.cta-button');

    // --- Theme Toggler ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme in localStorage
    if (localStorage.getItem('theme') === 'light') {
        body.classList.add('light-mode');
        themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        if (body.classList.contains('light-mode')) {
            themeToggle.textContent = '☀️';
            localStorage.setItem('theme', 'light');
        } else {
            themeToggle.textContent = '🌙';
            localStorage.setItem('theme', 'dark');
        }
    });

    // --- Navigation functionality ---

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all links and pages
            navLinks.forEach(l => l.classList.remove('active'));
            pages.forEach(page => page.classList.remove('active'));

            // Add active class to clicked link
            this.classList.add('active');

            // Show corresponding page
            const pageId = this.getAttribute('data-page');
            document.getElementById(pageId).classList.add('active');
        });
    });

    // --- CTA button functionality ---
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            if (pageId) {
                // Remove active class from all links and pages
                navLinks.forEach(l => l.classList.remove('active'));
                pages.forEach(page => page.classList.remove('active'));

                // Add active class to compiler link and page
                document.querySelector(`[data-page="${pageId}"]`).classList.add('active');
                document.getElementById(pageId).classList.add('active');
            }
        });
    });

    // --- Code execution functionality ---
    const runBtn = document.getElementById('run-btn');
    const codeInput = document.getElementById('code-input');
    const outputContent = document.getElementById('output-content');
    const languageSelect = document.getElementById('language');

    runBtn.addEventListener('click', function () {
        const code = codeInput.value;
        const language = languageSelect.value;

        // Show loading message
        outputContent.textContent = 'Executing code...';

        // Simulate code execution with a delay
        setTimeout(() => {
            // This is a simplified simulation - in a real application, 
            // you would send the code to a backend server for execution

            if (language === 'python') {
                // Simple Python code execution simulation
                try {
                    // This is just a simulation - not actual code execution
                    if (code.includes('print(')) {
                        // Extract text from print statements for simulation
                        const printMatches = code.match(/print\(([^)]+)\)/g);
                        if (printMatches) {
                            let output = '';
                            printMatches.forEach(match => {
                                const content = match.slice(6, -1); // Remove 'print(' and ')'
                                output += eval(content) + '\n';
                            });
                            outputContent.textContent = output || 'Code executed successfully!';
                        } else {
                            outputContent.textContent = 'Code executed successfully!';
                        }
                    } else {
                        outputContent.textContent = 'Code executed successfully!';
                    }
                } catch (error) {
                    outputContent.textContent = `Error: ${error.message}`;
                }
            } else if (language === 'javascript') {
                // Simple JavaScript code execution simulation
                try {
                    // This is just a simulation - not actual code execution
                    if (code.includes('console.log(')) {
                        // Extract text from console.log statements for simulation
                        const logMatches = code.match(/console\.log\(([^)]+)\)/g);
                        if (logMatches) {
                            let output = '';
                            logMatches.forEach(match => {
                                const content = match.slice(12, -1); // Remove 'console.log(' and ')'
                                output += eval(content) + '\n';
                            });
                            outputContent.textContent = output || 'Code executed successfully!';
                        } else {
                            outputContent.textContent = 'Code executed successfully!';
                        }
                    } else {
                        outputContent.textContent = 'Code executed successfully!';
                    }
                } catch (error) {
                    outputContent.textContent = `Error: ${error.message}`;
                }
            } else {
                // For other languages, just show a success message
                outputContent.textContent = `Code compiled successfully for ${language.toUpperCase()}!`;
            }
        }, 1000);
    });

    // --- Compiler action buttons ---
    const copyBtn = document.getElementById('copy-btn');
    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(codeInput.value).then(() => {
            copyBtn.textContent = 'Copied!';
            setTimeout(() => {
                copyBtn.textContent = 'Copy Code';
            }, 2000);
        });
    });

    const clearOutputBtn = document.getElementById('clear-output-btn');
    clearOutputBtn.addEventListener('click', () => {
        outputContent.textContent = 'Output will be displayed here...';
    });


    // --- Contact form submission ---
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });

    // --- Set default code based on selected language ---
    languageSelect.addEventListener('change', function () {
        const language = this.value;

        switch (language) {
            case 'python':
                codeInput.value = `# Welcome to CodeRunner!
# Write your Python code here and click "Run Code"

def hello_world():
    print("Hello, World!")
    return "Code executed successfully!"

hello_world()`;
                break;
            case 'javascript':
                codeInput.value = `// Welcome to CodeRunner!
// Write your JavaScript code here and click "Run Code"

function helloWorld() {
    console.log("Hello, World!");
    return "Code executed successfully!";
}

helloWorld();`;
                break;
            case 'java':
                codeInput.value = `// Welcome to CodeRunner!
// Write your Java code here and click "Run Code"

public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`;
                break;
            case 'cpp':
                codeInput.value = `// Welcome to CodeRunner!
// Write your C++ code here and click "Run Code"

#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`;
                break;
            case 'c':
                codeInput.value = `// Welcome to CodeRunner!
// Write your C code here and click "Run Code"

#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`;
                break;
        }
    });
});