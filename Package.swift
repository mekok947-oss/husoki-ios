// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "MusiqiImtahani",
    platforms: [.iOS(.v16)],
    products: [
        .executable(name: "MusiqiImtahani", targets: ["MusiqiImtahani"])
    ],
    targets: [
        .executableTarget(
            name: "MusiqiImtahani",
            path: "MusiqiImtahani",
            exclude: ["Info.plist"],
            sources: ["AppDelegate.swift", "ViewController.swift"],
            resources: [.copy("Resources/www")]
        )
    ]
)
