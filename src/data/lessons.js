export const topics = [
  {
    id: "linux-basics",
    name: "Linux Basics & Command Line",
    lessons: [
      {
        id: "shell-terminal",
        title: "Shell & Terminal: The Gateway to Linux",
        content: "The shell is a command-line interface where you run commands. Popular shells include Bash and Zsh. Run in your terminal emulator (GNOME Terminal, Windows Terminal, etc.).",
        example: "echo 'Hello'",
        xp: 10
      },
      {
        id: "basic-commands",
        title: "Essential Linux Commands: Navigating the System",
        content: "Commands to manage files and directories: ls (list), cd (change dir), cp (copy), mv (move), rm (delete), mkdir (create dir), touch (create file). Run in terminal.",
        example: "ls",
        xp: 15
      },
      {
        id: "text-manipulation",
        title: "Text Processing: Powerful Linux Text Utilities",
        content: "Commands to read and process text: cat, echo, grep, sed, awk, head, tail. Run in terminal on files or text streams.",
        example: "cat file1.txt",
        xp: 20
      },
      {
        id: "file-permissions",
        title: "File Permissions: Securing Linux Systems",
        content: "Manage access to files: chmod (permissions), chown (owner), chgrp (group). Run in terminal to secure files.",
        example: "chmod 755 file.txt",
        xp: 20
      },
      {
        id: "redirection-pipes",
        title: "Mastering Input/Output Redirection and Pipes",
        content: "Redirect output and combine commands: >, >>, <, |. Run in terminal to manipulate command input/output.",
        example: "ls | grep test",
        xp: 15
      },
      {
        id: "env-variables",
        title: "Environment Variables: System Configuration",
        content: "Configure environment: export sets variable, env lists variables, $PATH shows executable search paths. Run in terminal.",
        example: "echo $PATH",
        xp: 10
      }
    ]
  },
  {
    id: "file-system",
    name: "File System & Directory Structure",
    lessons: [
      {
        id: "filesystem-hierarchy",
        title: "Linux Filesystem Hierarchy: Standard Structure",
        content: "Linux filesystem structure: / (root), /bin (binaries), /etc (configs), /home (user dirs), /var (logs), /usr (apps). Explore with ls.",
        example: "ls /",
        xp: 15
      },
      {
        id: "disk-management",
        title: "Disk Management: Storage Configuration",
        content: "Manage disks and partitions: df (disk usage), du (folder size), mount/umount (mount devices), fdisk (partitioning), lsblk (list disks). Run in terminal.",
        example: "df -h",
        xp: 20
      },
      {
        id: "file-searching",
        title: "Efficient File Searching Techniques in Linux",
        content: "Find files: find, locate, which, whereis. Useful to locate files or executables. Run in terminal.",
        example: "find / -name test.txt",
        xp: 15
      }
    ]
  },
  {
    id: "user-permissions",
    name: "User & Permission Management",
    lessons: [
      {
        id: "user-accounts",
        title: "User Account Management in Linux Systems",
        content: "Manage users: useradd (create), usermod (modify), userdel (delete), passwd (set password). Run in terminal with sudo.",
        example: "sudo adduser john",
        xp: 20
      },
      {
        id: "groups",
        title: "Working with User Groups in Linux",
        content: "Manage groups: groupadd, groupmod, groupdel. Useful for permission management. Run in terminal.",
        example: "groupadd devs",
        xp: 15
      },
      {
        id: "sudo-root",
        title: "Understanding Sudo and Root Privileges",
        content: "Run commands as root: sudo (execute as superuser), su (switch user), visudo (edit sudoers). Run in terminal carefully.",
        example: "sudo -i",
        xp: 15
      },
      {
        id: "file-ownership",
        title: "Advanced File Permissions and Ownership",
        content: "Change ownership and permissions: chmod (permissions), chown (owner), umask (default permissions). Run in terminal.",
        example: "chown user file.txt",
        xp: 20
      }
    ]
  },
  {
    id: "process-management",
    name: "Process Management",
    lessons: [
      {
        id: "view-processes",
        title: "Monitoring and Viewing System Processes",
        content: "Monitor processes: ps (list), top (live view), htop (interactive), pgrep (search). Run in terminal.",
        example: "ps aux",
        xp: 15
      },
      {
        id: "process-control",
        title: "Controlling and Managing Linux Processes",
        content: "Control processes: kill, pkill, killall, nice (priority), renice. Run in terminal to terminate or adjust processes.",
        example: "kill 1234",
        xp: 20
      },
      {
        id: "background-jobs",
        title: "Running Background and Foreground Jobs",
        content: "Manage jobs: jobs (list), fg (foreground), bg (background), &, nohup. Run commands in background or foreground.",
        example: "sleep 60 &",
        xp: 15
      }
    ]
  },
  {
    id: "networking",
    name: "Networking in Linux",
    lessons: [
      {
        id: "network-commands",
        title: "Essential Network Commands and Tools",
        content: "Monitor and test network: ping, ifconfig/ip, netstat, ss, traceroute, dig, nslookup. Run in terminal to troubleshoot.",
        example: "ping google.com",
        xp: 20
      },
      {
        id: "ssh-remote",
        title: "SSH for Secure Remote Access and File Transfer",
        content: "Connect and transfer files remotely: ssh, scp, rsync, ssh-keygen. Run in terminal to access other systems securely.",
        example: "ssh user@host",
        xp: 25
      },
      {
        id: "firewall",
        title: "Configuring Firewall and Network Security",
        content: "Configure firewall: iptables, ufw, firewalld. Run in terminal to manage network access.",
        example: "ufw status",
        xp: 15
      }
    ]
  },
  {
    id: "package-management",
    name: "Package Management",
    lessons: [
      {
        id: "debian-apt",
        title: "APT Package Management for Debian/Ubuntu",
        content: "Manage packages: apt, apt-get, dpkg. Run in terminal to install, update, remove software.",
        example: "sudo apt update",
        xp: 15
      },
      {
        id: "rhel-yum",
        title: "YUM/DNF Package Management for RHEL/CentOS",
        content: "Manage packages: yum, dnf, rpm. Run in terminal to install or remove software.",
        example: "sudo yum install vim",
        xp: 15
      },
      {
        id: "arch-pacman",
        title: "Pacman Package Management for Arch Linux",
        content: "Manage packages: pacman, yay. Run in terminal to install or remove packages.",
        example: "sudo pacman -S vim",
        xp: 15
      },
      {
        id: "snap-flatpak",
        title: "Universal Packages with Snap and Flatpak",
        content: "Install universal packages: snap, flatpak. Run in terminal to install apps.",
        example: "snap install hello",
        xp: 10
      }
    ]
  },
  {
    id: "shell-scripting",
    name: "Shell Scripting & Automation",
    lessons: [
      {
        id: "bash-basics",
        title: "Fundamentals of Bash Scripting",
        content: "Learn variables, loops, conditionals, functions to automate tasks. Run scripts in terminal.",
        example: "echo 'Hello'",
        xp: 25
      },
      {
        id: "cron-jobs",
        title: "Automating Tasks with Cron Jobs",
        content: "Schedule tasks automatically: crontab -e, /etc/cron.d/. Run in terminal to set up recurring jobs.",
        example: "crontab -l",
        xp: 15
      },
      {
        id: "systemd-services",
        title: "Managing Services with Systemd",
        content: "Manage services and timers: systemctl, journalctl. Run in terminal to start, stop, or check status.",
        example: "systemctl status ssh",
        xp: 20
      }
    ]
  },
  {
    id: "system-monitoring",
    name: "System Monitoring & Logs",
    lessons: [
      {
        id: "system-logs",
        title: "Analyzing System Logs for Troubleshooting",
        content: "View system logs: /var/log/, journalctl, dmesg. Run in terminal to debug issues.",
        example: "journalctl -xe",
        xp: 15
      },
      {
        id: "performance-monitoring",
        title: "System Performance Monitoring Tools",
        content: "Check system performance: top, htop, vmstat, iostat, sar. Run in terminal to monitor resources.",
        example: "htop",
        xp: 20
      },
      {
        id: "disk-memory",
        title: "Monitoring Disk I/O and Memory Usage",
        content: "Check disk and memory: free, df, du, iotop. Run in terminal to analyze resource usage.",
        example: "df -h",
        xp: 15
      }
    ]
  },
  {
    id: "security-hardening",
    name: "Security & Hardening",
    lessons: [
      {
        id: "ssh-security",
        title: "Securing SSH for Remote Access",
        content: "Secure SSH: /etc/ssh/sshd_config, key-based auth. Run commands in terminal to view or configure.",
        example: "cat /etc/ssh/sshd_config",
        xp: 20
      },
      {
        id: "selinux-apparmor",
        title: "Security Modules: SELinux and AppArmor",
        content: "Security modules: sestatus, getenforce, setenforce. Run in terminal to check and manage policies.",
        example: "sestatus",
        xp: 25
      },
      {
        id: "file-integrity",
        title: "File Integrity Checking and Verification",
        content: "Verify file integrity: md5sum, sha256sum, tripwire, aide. Run in terminal on files you want to check.",
        example: "md5sum file.txt",
        xp: 20
      }
    ]
  }
];