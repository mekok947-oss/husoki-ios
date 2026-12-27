import UIKit
import WebKit

final class ViewController: UIViewController {
    private var webView: WKWebView!

    override func viewDidLoad() {
        super.viewDidLoad()

        let contentController = WKUserContentController()
        let configuration = WKWebViewConfiguration()
        configuration.userContentController = contentController
        configuration.allowsInlineMediaPlayback = true

        webView = WKWebView(frame: .zero, configuration: configuration)
        webView.translatesAutoresizingMaskIntoConstraints = false
        webView.isOpaque = false
        webView.backgroundColor = UIColor(red: 0.957, green: 0.961, blue: 0.984, alpha: 1)
        webView.scrollView.contentInsetAdjustmentBehavior = .never

        view.addSubview(webView)
        NSLayoutConstraint.activate([
            webView.topAnchor.constraint(equalTo: view.topAnchor),
            webView.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            webView.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            webView.trailingAnchor.constraint(equalTo: view.trailingAnchor)
        ])

#if SWIFT_PACKAGE
        let appBundle = Bundle.module
#else
        let appBundle = Bundle.main
#endif
        if let page = appBundle.url(forResource: "index", withExtension: "html", subdirectory: "www")
            ?? appBundle.url(forResource: "index", withExtension: "html", subdirectory: "Resources/www") {
            webView.loadFileURL(page, allowingReadAccessTo: page.deletingLastPathComponent())
        } else {
            showMissingContentError()
        }
    }

    private func showMissingContentError() {
        let message = UILabel()
        message.text = "Tətbiq faylları tapılmadı. Xcode layihəsində Resources/www qovluğunun əlavə olunduğunu yoxlayın."
        message.textAlignment = .center
        message.numberOfLines = 0
        message.textColor = .darkGray
        message.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(message)
        NSLayoutConstraint.activate([
            message.leadingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.leadingAnchor, constant: 24),
            message.trailingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.trailingAnchor, constant: -24),
            message.centerYAnchor.constraint(equalTo: view.centerYAnchor)
        ])
    }
}
